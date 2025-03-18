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
  canEdit: boolean;
  canDelete: boolean;
};

function DisplayNote({ id }: DisplayNoteProps) {
  const [dbNote, setDbNote] = useState<Note | null>(null);
  const user = useUser();
  const canEdit = !!(user && dbNote && user.uid === dbNote.uid); // Owner
  const canDelete = !!(
    user &&
    dbNote &&
    (user.uid === dbNote.uid || user.role === 'admin')
  ); // Owner OR admin

  // Fetch note from db
  useEffect(() => {
    (async () => {
      setDbNote(await getNote({ id }));
    })();
  }, [id]);

  return (
    <>
      {dbNote ? (
        canEdit || canDelete ? (
          <EditNote id={id} canDelete={canDelete} canEdit={canEdit} />
        ) : dbNote ? (
          <ViewNote dbNote={dbNote} />
        ) : (
          <></>
        )
      ) : (
        <></>
      )}
      <Separator className='my-5' />
      <Comments id={id} />
    </>
  );
}

export { DisplayNote };
