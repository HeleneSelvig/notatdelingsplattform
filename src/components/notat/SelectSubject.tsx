'use client';

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/Select';
import { type Subject, getSubjects } from '@/lib/firebase/database/subjects';
import { type ComponentPropsWithoutRef, useEffect, useState } from 'react';

type SelectSubjectProps = {
  value: string;
  onValueChange: (value: string) => void;
} & ComponentPropsWithoutRef<typeof Select>;

function SelectSubject({ value, onValueChange, ...props }: SelectSubjectProps) {
  const [subjects, setSubjects] = useState<Subject[]>([]);

  useEffect(() => {
    (async () => {
      const subjects = await getSubjects();
      setSubjects(
        subjects.sort((s1, s2) => {
          return s1.code.localeCompare(s2.code);
        }),
      );
    })();
  });

  return (
    <Select
      value={value}
      onValueChange={onValueChange}
      {...props}
      defaultValue='none'
    >
      <SelectTrigger className='w-36'>
        <SelectValue defaultValue='none' />
      </SelectTrigger>
      <SelectContent className='max-h-80'>
        <SelectGroup>
          <SelectItem value='none'>Ingen</SelectItem>
          {subjects.map((subject) => (
            <SelectItem key={subject.code} value={subject.code}>
              {subject.code}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}

export { SelectSubject };
