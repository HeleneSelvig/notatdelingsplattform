'use client';

import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Label } from '@/components/ui/Label';
import { Textarea } from '@/components/ui/Textarea';
import {
  type Note,
  getUserRating,
  newNoterating,
} from '@/lib/firebase/database/note';
import { StarIcon } from 'lucide-react';
import { useEffect, useState } from 'react';

type ViewNoteProps = {
  dbNote: Note;
  uid: string;
  id: string;
};

function ViewNote({ dbNote, uid, id }: ViewNoteProps) {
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

    // Sets note as newest of stored notes
    const note =
      localNote && dbNote
        ? localNote.timestamp > dbNote.timestamp
          ? localNote
          : dbNote
        : localNote || dbNote || null;
    // Sets rating field to note's rating in db
    setRating(Number(note.rating) || 0);
  }, [dbNote, id]);

  return (
    <div className='flex gap-5'>
      <div className='flex w-4/5 flex-col gap-3'>
        <h1>{dbNote.title}</h1>
        <p>{dbNote.content}</p>
      </div>
      <div className='flex flex-col gap-3'>
        <span>Fag: {dbNote.subjectCode}</span>
        <span>Sist endret: {dbNote.timestamp.toLocaleString()}</span>
        <span>Vurdering: {rating ? rating : 'Ikke vurdert'}</span>
        {uid !== '' && (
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
        )}
        {uid !== '' && <Button
          onClick={() => {
            newNoterating({ id, uid, newRating: userRating });
            setIsRatingSaved('Vurdering er lagret!');
          }}
        >
          Lagre vurdering
        </Button>}
        <span className='mt-2 text-green-500'>{isRatingSaved}</span>
      </div>
    </div>
  );
}

export { ViewNote };
