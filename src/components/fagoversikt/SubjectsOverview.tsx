'use client';

import { SubjectCard } from '@/components/fagoversikt/SubjectCard';
import { Input } from '@/components/ui/Input';
import { subjects } from '@/mock-data/subjects';
import { useEffect, useState } from 'react';

function SubjectsOverview() {
  const [searchTerm, setSearchTerm] = useState('');
  const [subjectList, setSubjectList] = useState(subjects);

  // Filters out subjects not matching search term
  useEffect(() => {
    let subjectList = subjects;
    subjectList = subjectList.filter((subject) => {
      return (
        subject.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
        subject.title.toLowerCase().includes(searchTerm.toLowerCase())
      );
    });
    setSubjectList(subjectList);
  }, [searchTerm]);

  return (
    <>
      <div className='flex'>
        <Input
          value={searchTerm}
          onChange={(event) => {
            setSearchTerm(event.target.value);
          }}
        />
      </div>
      <div className='mx-auto mt-5 grid w-3/4 grid-cols-3 justify-between gap-3'>
        {subjectList.map((subject) => (
          <SubjectCard
            key={subject.id}
            code={subject.code}
            title={subject.title}
            favourite={subject.favourite}
            notes={subject.notes}
            favourites={subject.favourites}
          />
        ))}
      </div>
    </>
  );
}

export { SubjectsOverview };
