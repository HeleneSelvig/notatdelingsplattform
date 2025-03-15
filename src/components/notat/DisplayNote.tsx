'use client';

import { type Note, getNote } from '@/lib/firebase/database/note';
import { useUser } from '@/lib/providers/UserContext';
import { useEffect, useState } from 'react';
import { EditNote } from './EditNote';
import { ViewNote } from './ViewNote';

type DisplayNoteProps = {
  id: string;
};

function DisplayNote({ id }: DisplayNoteProps) {
  const [dbNote, setDbNote] = useState<Note | null>(null);
  const user = useUser();
  const uid = user ? user.uid : '';

  // Fetch note from db
  useEffect(() => {
    if (uid) {
      (async () => {
        setDbNote(await getNote({ id }));
      })();
    }
  }, [id, uid]);

  return user && user.uid === dbNote?.uid ? (
    <EditNote id={id} />
  ) : dbNote ? (
    <ViewNote dbNote={dbNote} uid={uid} id={id} />
  ) : (
    <></>
  );
}

export { DisplayNote };
