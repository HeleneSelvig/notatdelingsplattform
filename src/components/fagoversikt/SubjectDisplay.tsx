'use client';

import { SortCondition } from '@/components/fagoversikt/SortBy';
import { SubjectCard } from '@/components/fagoversikt/SubjectCard';
import { PaginationCarousel } from '@/components/ui/PaginationCarousel';
import { db } from '@/lib/firebase/database';
import { type Subject, getSubjects } from '@/lib/firebase/database/subjects';
import { collection, onSnapshot } from 'firebase/firestore';
import { useState } from 'react';

type SubjectDisplayProps = {
  searchTerm: string;
  sortBy: string;
  page: number;
  setPage: (page: number) => void;
};

function SubjectDisplay({
  searchTerm,
  sortBy,
  page,
  setPage,
}: SubjectDisplayProps) {
  const [allSubjects, setAllSubjects] = useState<Subject[]>([]);

  // Update list of subjects when database updates
  onSnapshot(collection(db, 'subjects'), async () => {
    setAllSubjects(await getSubjects());
  });

  // Sets filtered and sorted list of subjects
  function getSubjectList() {
    let subjects = allSubjects;
    // Filter out subjects not matcing search term
    subjects = subjects.filter((subject) => {
      return (
        subject.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
        subject.title.toLowerCase().includes(searchTerm.toLowerCase())
      );
    });
    // Sort list by selected condition
    subjects = subjects.sort((s1, s2) => {
      switch (sortBy) {
        case SortCondition.FavoritesAsc:
          return s1.favorites - s2.favorites;
        case SortCondition.FavoritesDesc:
          return s2.favorites - s1.favorites;
        case SortCondition.NotesAsc:
          return s1.notes - s2.notes;
        case SortCondition.NotesDesc:
          return s2.notes - s1.notes;
        case SortCondition.AlphabeticalAsc:
          return s1.code.localeCompare(s2.code);
        case SortCondition.AlphabeticalDesc:
          return s2.code.localeCompare(s1.code);
        default:
          return 0;
      }
    });
    return subjects;
  }

  const subjects = getSubjectList();
  const displayedSubjects = subjects.slice(12 * (page - 1), 12 * page);

  return (
    <>
      <div className='mx-auto my-5 grid grid-cols-3 justify-between gap-3'>
        {displayedSubjects.map((subject) => (
          <SubjectCard
            key={subject.code}
            code={subject.code}
            title={subject.title}
            favorite={false}
            notes={subject.notes}
            favorites={subject.favorites}
          />
        ))}
      </div>
      <PaginationCarousel
        className='mx-auto'
        pages={Math.ceil(subjects.length / 12)}
        page={page}
        setPage={setPage}
      />
    </>
  );
}

export { SubjectDisplay };
