'use client';

import { type Note, getNote } from '@/lib/firebase/database/note';
import { type User, getUserData } from '@/lib/firebase/database/user';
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
  const [userData, setUserData] = useState<User | null>(null);

  useEffect(() => {
    (async () => {
      user && setUserData(await getUserData({ uid: user.uid }));
    })();
  }, [user]);

  const canEdit = !!(user && dbNote && user.uid === dbNote.uid); // Owner
  const canDelete = !!(
    user &&
    userData &&
    dbNote &&
    (user.uid === dbNote.uid || userData.role === 'admin')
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
