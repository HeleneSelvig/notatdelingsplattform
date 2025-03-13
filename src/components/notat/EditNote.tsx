'use client';

import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Label } from '@/components/ui/Label';
import { Textarea } from '@/components/ui/Textarea';
import {
  type Note,
  getNote,
  getUserRating,
  newNoterating,
  deleteNote,
  setNote,
} from '@/lib/firebase/database/note';
import { useRouter } from 'next/navigation';
import { useUser } from '@/lib/providers/UserContext';
import { StarIcon } from 'lucide-react';
import { useEffect, useState } from 'react';
import { SelectSubject } from './SelectSubject';

type EditNoteProps = {
  id: string;
};

function EditNote({ id }: EditNoteProps) {
  const router = useRouter();
  const [dbNote, setDbNote] = useState<Note | null>(null);

  // Fetch note from db
  useEffect(() => {
    (async () => {
      setDbNote(await getNote({ id }));
    })();
  }, [id]);

  //Fetch user id for rating
  const user = useUser();
  const uid = user?.uid || 'Gjest';

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [subjectCode, setSubjectCode] = useState('');
  const [timestamp, setTimestamp] = useState<Date | null>(null);

  const [rating, setRating] = useState<number | null>(null);
  const [userRating, setUserRating] = useState<number>(0);
  const [isRatingSaved, setIsRatingSaved] = useState('');

  useEffect(() => {
    (async () => {
      setUserRating(await getUserRating({ id, uid }));
    })();
  }, [id, uid]);

  // Set fields to the newest version of the note
  useEffect(() => {
    const localJsonNote = localStorage.getItem(`note-${id}`);
    const localNote = localJsonNote
      ? (JSON.parse(localJsonNote) as Note)
      : null;
    // Correctly format date
    if (localNote) {
      localNote.timestamp = new Date(localNote.timestamp);
    }

    // Sets note as newest of stored notes
    const note =
      localNote && dbNote
        ? localNote.timestamp > dbNote.timestamp
          ? localNote
          : dbNote
        : localNote || dbNote || null;
    // Sets fields to note fields if note is newer than current fields
    if (note && (!timestamp || timestamp < note.timestamp)) {
      setTitle(note.title);
      setContent(note.content);
      setSubjectCode(note.subjectCode);
      setTimestamp(note.timestamp);
      setRating(Number(note.rating) || 0);
    }
  }, [id, timestamp, dbNote]);

  // Set timestamp and localNote on update
  useEffect(() => {
    // Doesn't update if there's no note in db
    if (!dbNote) {
      return;
    }
    const timestamp = new Date();
    setTimestamp(timestamp);
    localStorage.setItem(
      `note-${id}`,
      JSON.stringify({
        title: title,
        content: content,
        subjectCode: subjectCode,
        timestamp: timestamp,
        rating: rating,
      } as Note),
    );
  }, [id, dbNote, title, content, subjectCode, rating]);

  return (
    <div className='flex gap-5'>
      <div className='flex w-4/5 flex-col gap-3'>
        <div className='flex items-center gap-3'>
          <Label htmlFor='title'>Tittel:</Label>
          <Input
            id='title'
            className='w-1/3'
            value={title}
            onChange={(event) => {
              setTitle(event.target.value);
            }}
          />
        </div>
        <Textarea
          placeholder='Skriv notatet ditt her ...'
          rows={20}
          className='resize-none py-2'
          value={content}
          onChange={(event) => {
            setContent(event.target.value);
          }}
        />
      </div>
      <div className='flex flex-col justify-between'>
        <div className='flex flex-col gap-3'>
          <div className='flex items-center gap-3'>
            <span>Fag:</span>
            <SelectSubject
              value={subjectCode}
              onValueChange={(value) => setSubjectCode(value)}
            />
          </div>
          <span>
            Sist endret: {timestamp ? timestamp.toLocaleString() : '-'}
          </span>
          <span>Vurdering: {rating ? rating : '-'}</span>
          <div className='flex flex-row'>
            {[1, 2, 3, 4, 5].map((star) => (
              <Button
                key={star}
                variant='ghost'
                size='sm-icon'
                onClick={() => setUserRating(star)}
              >
                <StarIcon
                  className={`${
                    userRating >= star ? 'fill-yellow-400' : 'text-gray-400'
                  }`}
                />
              </Button>
            ))}
          </div>
          <Button
            onClick={() => {
              newNoterating({ id, uid, newRating: userRating });
              setIsRatingSaved('Vurdering er lagret!');
            }}
          >
            Lagre vurdering
          </Button>
          <span className='mt-2 text-green-500'>{isRatingSaved}</span>
        </div>
        <div className='flex flex-col gap-3'>
          <Button
            variant='destructive'
            onClick={async () => {
              await deleteNote({ id: id });
              router.back();
            }}
          >
            Slett notat
          </Button>
          <Button
            onClick={() => {
              timestamp &&
                dbNote &&
                setNote({
                  id: id,
                  title: title,
                  content: content,
                  subjectCode: subjectCode,
                  timestamp: timestamp,
                });
            }}
          >
            Lagre notat
          </Button>
        </div>
      </div>
    </div>
  );
}

export { EditNote };
