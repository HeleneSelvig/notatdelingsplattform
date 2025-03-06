'use client';

import type { Note } from '@/lib/firebase/database/note';

type ViewNoteProps = {
  dbNote: Note;
};

function ViewNote({ dbNote }: ViewNoteProps) {
  return (
    <div className='flex gap-5'>
      <div className='flex w-4/5 flex-col gap-3'>
        <h1>{dbNote.title}</h1>
        <p>{dbNote.content}</p>
      </div>
      <div className='flex flex-col gap-3'>
        <span>Fag: {dbNote.subjectCode}</span>
        <span>Sist endret: {dbNote.timestamp.toLocaleString()}</span>
      </div>
    </div>
  );
}

export { ViewNote };
