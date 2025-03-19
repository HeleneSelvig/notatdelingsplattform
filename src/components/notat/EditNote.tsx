'use client';

import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Label } from '@/components/ui/Label';
import { Textarea } from '@/components/ui/Textarea';
import {
  type Note,
  deleteNote,
  getNote,
  getUserRating,
  newNoterating,
  setNote,
} from '@/lib/firebase/database/note';
import { useUser } from '@/lib/providers/UserContext';
import { StarIcon } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { SelectSubject } from './SelectSubject';
import { SelectTag} from './SelectTag';
import {Tag} from '@/lib/firebase/database/tags';


type EditNoteProps = {
  id: string;
  canDelete: boolean;
  canEdit: boolean;
};

function EditNote({ id, canDelete, canEdit }: EditNoteProps) {
  const router = useRouter();
  const [dbNote, setDbNote] = useState<Note | null>(null);
  const [rating, setRating] = useState<number | null>(null);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [subjectCode, setSubjectCode] = useState('');
  const [timestamp, setTimestamp] = useState<Date | null>(null);
  const [tag, setTag] = useState<Tag>('none');

  // Fetch note from database
  useEffect(() => {
    (async () => {
      setDbNote(await getNote({ id }));
    })();
  }, [id]);

  //Fetch user id for rating
  const user = useUser();
  const uid = user?.uid || 'Gjest';




  // Set fields to the newest version of the note
  useEffect(() => {
    const localJsonNote = localStorage.getItem(`note-${id}`);
    const localNote = localJsonNote
      ? (JSON.parse(localJsonNote) as Note)
      : null;
    // Correct timestamp parsing
    if (localNote) {
      localNote.timestamp = new Date(localNote.timestamp);
    }

    // Choose latest version between local and db
    const note =
      localNote && dbNote
        ? localNote.timestamp > dbNote.timestamp
          ? localNote
          : dbNote
        : localNote || dbNote || null;
    // Sync state if newer note is found
    if (note && (!timestamp || timestamp < note.timestamp)) {
      setTitle(note.title);
      setContent(note.content);
      setSubjectCode(note.subjectCode);
      setTimestamp(note.timestamp);
      setTag(note.tag as Tag);
      setRating(Number(note.rating) || 0);
    }
  }, [id, timestamp, dbNote]);

  // Auto-save changes to localStorage (only if canEdit)
  useEffect(() => {
    if (!dbNote || !canEdit) return;
    const timestamp = new Date();
    setTimestamp(timestamp);
    localStorage.setItem(
      `note-${id}`,
      JSON.stringify({
        title,
        content,
        subjectCode,
        timestamp,
        tag,
        rating,
      } as Note),
    );
  }, [id, dbNote, title, content, subjectCode, canEdit, tag, rating]);

  return (
    <div className='flex gap-5'>
      <div className='flex w-4/5 flex-col gap-3'>
        {/* Title */}
        <div className='flex items-center gap-3'>
          {canEdit ? (
            // Show the label and input for users who can edit
            <>
              <Label htmlFor='title'>Tittel:</Label>
              <Input
                id='title'
                className='w-1/3 text-2xl' // Make the input text larger
                value={title}
                onChange={(event) => setTitle(event.target.value)}
              />
            </>
          ) : (
            // For non-editable users, show the title in a larger font
            <h1 className='font-semibold text-3xl'>
              {title || 'Ingen tittel'}
            </h1> // Bigger title for non-edit users
          )}
        </div>

        {/* Content */}
        {canEdit ? (
          <Textarea
            placeholder='Skriv notatet ditt her ...'
            rows={20}
            className='resize-none py-2'
            value={content}
            onChange={(event) => setContent(event.target.value)}
          />
        ) : (
          <p className='whitespace-pre-wrap leading-relaxed'>
            {content || 'Ingen innhold'}
          </p>
        )}
      </div>

      <div className='flex flex-col justify-between'>
        <div className='flex flex-col gap-3'>
          {/* Subject */}
          <div className='flex items-center gap-3'>
            <div className='flex flex-col gap-3'>
            <span>Fag:</span>
            <span>Tag:</span>
            </div>
            {canEdit ? (
              <div>
              <SelectSubject
                value={subjectCode}
                onValueChange={(value) => setSubjectCode(value)}
              />
              
              <SelectTag
              value={tag}
              onValueChange={(value) => setTag(value as Tag)}
              />
              </div>
            ) : (
              <div>
              <span className='font-medium'>{subjectCode || '-'}</span>
              {tag !== 'none' && <span className='font-medium'>{tag}</span>}
              </div>
            )}
            
            
          </div>

          {/* Last Edited */}
          <span>
            Sist endret: {timestamp ? timestamp.toLocaleString() : '-'}
          </span>
          <span>Vurdering: {rating ? rating : 'Ikke vurdert'}</span>
        </div>

        {/* Action Buttons */}
        <div className='flex flex-col gap-3'>
          {/* Delete Note */}
          {canDelete && (
            <Button
              variant='destructive'
              onClick={async () => {
                await deleteNote({ id });
                router.back();
              }}
              className='mt-10' // Adjust space between buttons
            >
              Slett notat
            </Button>
          )}

          {/* Save Note */}
          {canEdit && (
            <Button
              onClick={() => {
                timestamp &&
                  dbNote &&
                  setNote({
                    id,
                    title,
                    content,
                    subjectCode,
                    timestamp,
                    tag,
                  });
              }}
            >
              Lagre notat
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}

export { EditNote };
