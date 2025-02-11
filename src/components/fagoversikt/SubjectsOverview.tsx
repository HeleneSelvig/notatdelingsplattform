'use client';

import { SortBy } from '@/components/fagoversikt/SortBy';
import { SubjectCard } from '@/components/fagoversikt/SubjectCard';
import { SearchBar } from '@/components/ui/SearchBar';
import { subjects } from '@/mock-data/subjects';
import { useQueryState } from 'nuqs';
import { useEffect, useState } from 'react';

function SubjectsOverview() {
  const [searchTerm, setSearchTerm] = useQueryState('filter', {
    defaultValue: '',
  });
  const [sortBy, setSortBy] = useQueryState('sort', { defaultValue: 'none' });
  const [page, setPage] = useQueryState('page', { defaultValue: '1' });
  const [subjectList, setSubjectList] = useState(subjects.slice(0, 12));

  // Filters and sorts subjects
  useEffect(() => {
    let subjectList = subjects;
    // Filters out subjects not matcing search term
    subjectList = subjectList.filter((subject) => {
      return (
        subject.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
        subject.title.toLowerCase().includes(searchTerm.toLowerCase())
      );
    });
    // Sort list by selected condition
    subjectList = subjectList.sort((s1, s2) => {
      switch (sortBy) {
        case 'favorites(asc)':
          return s1.favorites - s2.favorites;
        case 'favorites(desc)':
          return s2.favorites - s1.favorites;
        case 'notes(asc)':
          return s1.notes - s2.notes;
        case 'notes(desc)':
          return s2.notes - s1.notes;
        case 'alphabetical(asc)':
          return s1.code.localeCompare(s2.code);
        case 'alphabetical(desc)':
          return s2.code.localeCompare(s1.code);
        default:
          return s1.id - s2.id;
      }
    });
    // Filter out subjects on other pages (12 subjects per page)
    subjectList = subjectList.slice(
      12 * (Number(page) - 1),
      12 * (Number(page) - 1) + 12,
    );
    // Set subject list as shown subjects
    setSubjectList(subjectList);
  }, [searchTerm, sortBy, page]);

  return (
    <div className='mx-auto mt-5 w-3/4'>
      <div className='mx-auto flex w-3/4 gap-3'>
        <SearchBar
          placeholder='Søk etter fag ...'
          value={searchTerm}
          onChange={(event) => {
            setSearchTerm(event.target.value);
          }}
        />
        <SortBy
          value={sortBy}
          onValueChange={(value) => {
            setSortBy(value);
          }}
        />
      </div>
      <div className='mt-5 grid grid-cols-3 justify-between gap-3'>
        {subjectList.map((subject) => (
          <SubjectCard
            key={subject.id}
            code={subject.code}
            title={subject.title}
            favorite={subject.favorite}
            notes={subject.notes}
            favorites={subject.favorites}
          />
        ))}
      </div>
    </div>
  );
}

export { SubjectsOverview };
