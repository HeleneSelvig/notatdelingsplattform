'use client';

import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Label } from '@/components/ui/Label';
import { Textarea } from '@/components/ui/Textarea';
import { getNote } from '@/lib/firebase/database/note';
import { useEffect, useState } from 'react';

type EditNoteProps = {
  id: string;
};

function EditNote({ id }: EditNoteProps) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [subjectCode, setSubjectCode] = useState('');
  const [timestamp, setTimestamp] = useState<Date | null>(null);

  useEffect(() => {
    (async () => {
      const note = await getNote({ id });
      console.log(note.timestamp);
      setTitle(note.title);
      setContent(note.content);
      setSubjectCode(note.subjectCode);
      setTimestamp(note.timestamp);

      localStorage.setItem(`note-${id}`, JSON.stringify(note));
    })();
  }, [id]);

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
          <span>Fag: {subjectCode}</span>
          {timestamp ? (
            <span>Sist endret: {timestamp.toLocaleString()}</span>
          ) : (
            <p>d</p>
          )}
        </div>
        <Button>Lagre notat</Button>
      </div>
    </div>
  );
}

export { EditNote };
