'use client';

import { NotatCard } from '@/components/notaterFag/NotatCard';
import { SortCondition } from '@/components/notaterFag/SortBy';
import { PaginationCarousel } from '@/components/ui/PaginationCarousel';
import { type Note, getNotes } from '@/lib/firebase/database/notes';
import { useEffect, useState } from 'react';

type SubjectDisplayProps = {
  code: string;
  searchTerm: string;
  sortBy: string;
  page: number;
  setPage: (page: number) => void;
};

function SubjectDisplay({
  code,
  searchTerm,
  sortBy,
  page,
  setPage,
}: SubjectDisplayProps) {
  const [allNotes, setAllNotes] = useState<Note[] | null>(null);

  useEffect(() => {
    (async () => {
      code && setAllNotes(await getNotes({ subjectCode: code }));
    })();
  }, [code]);

  // Sets filtered and sorted list of subjects
  function getNotatList() {
    if (!allNotes) return null;
    let notatListe = allNotes;
    // Filter out subjects not matcing search term
    notatListe = notatListe.filter((notat) => {
      return (
        notat.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
        notat.title.toLowerCase().includes(searchTerm.toLowerCase())
      );
    });
    // Sort list by selected condition
    notatListe = notatListe.sort((s1, s2) => {
      switch (sortBy) {
        case SortCondition.AlphabeticalAsc:
          return s1.subjectCode.localeCompare(s2.subjectCode);
        case SortCondition.AlphabeticalDesc:
          return s2.subjectCode.localeCompare(s1.subjectCode);
        default:
          return 0;
      }
    });
    return notatListe;
  }

  const notatListe = getNotatList();
  const displayedNotes = notatListe?.slice(12 * (page - 1), 12 * page);

  const pages = notatListe ? Math.ceil(notatListe.length / 12) : 0;

  return (
    <>
      {notatListe && displayedNotes ? (
        <>
          {' '}
          <div className='mx-auto my-5 grid grid-cols-3 justify-between gap-3'>
            {notatListe.length === 0 ? (
              <p className='col-span-3 text-center'>
                Finnes ingen notater til {code}
              </p>
            ) : (
              displayedNotes.map((notat) => (
                <NotatCard
                  key={notat.id}
                  title={notat.title}
                  description={notat.content}
                  favorite={false}
                  rating={0}
                />
              ))
            )}
          </div>
          <PaginationCarousel
            className='mx-auto'
            pages={pages}
            page={page}
            setPage={setPage}
          />
        </>
      ) : (
        <></>
      )}
    </>
  );
}

export { SubjectDisplay };
