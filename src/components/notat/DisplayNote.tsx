'use client';

import { type Note, getNote } from '@/lib/firebase/database/note';
import { useUser } from '@/lib/providers/UserContext';
import { useEffect, useState } from 'react';
import { Separator } from '../ui/Separator';
import { Comments } from './Comments';
import { EditNote } from './EditNote';
import { ViewNote } from './ViewNote';

type DisplayNoteProps = {
  id: string;
};

function DisplayNote({ id }: DisplayNoteProps) {
  const [dbNote, setDbNote] = useState<Note | null>(null);
  const user = useUser();

  // Fetch note from db
  useEffect(() => {
    (async () => {
      setDbNote(await getNote({ id }));
    })();
  }, [id]);

  return (
    <>
      {user && user.uid === dbNote?.uid ? (
        <EditNote id={id} />
      ) : dbNote ? (
        <ViewNote dbNote={dbNote} />
      ) : (
        <></>
      )}
      <Separator className='my-5' />
      <Comments id={id} />
    </>
  );
}

export { DisplayNote };
