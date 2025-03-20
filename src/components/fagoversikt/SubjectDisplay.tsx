'use client';

import { SortCondition } from '@/components/fagoversikt/SortSubjectsBy';
import { SubjectCard } from '@/components/fagoversikt/SubjectCard';
import { PaginationCarousel } from '@/components/ui/PaginationCarousel';
import { type Subject, getSubjects } from '@/lib/firebase/database/subjects';
import { type User, getUserData } from '@/lib/firebase/database/user';
import { useUser } from '@/lib/providers/UserContext';
import { useEffect, useState } from 'react';
import { SubjectDisplaySkeleton } from './SubjectDisplaySkeleton';

type SubjectDisplayProps = {
  searchTerm: string;
  sortBy: string;
  page: number;
  showFavorites: boolean;
  setPage: (page: number) => void;
};

function SubjectDisplay({
  searchTerm,
  sortBy,
  page,
  showFavorites,
  setPage,
}: SubjectDisplayProps) {
  const user = useUser();
  const [userData, setUserData] = useState<User | null>(null);

  useEffect(() => {
    (async () => {
      user && setUserData(await getUserData({ uid: user.uid }));
    })();
  }, [user]);

  const [allSubjects, setAllSubjects] = useState<Subject[] | null>(null);

  // Update list of subjects when database updates
  useEffect(() => {
    (async () => {
      setAllSubjects(await getSubjects());
    })();
  }, []);

  // Sets filtered and sorted list of subjects
  function getSubjectList() {
    if (!allSubjects) return null;
    let subjects = allSubjects;
    //Filter on favorites
    if (showFavorites && userData) {
      subjects = subjects.filter((subject) =>
        userData.favoriteSubjects.includes(subject.code),
      );
    }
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
  const displayedSubjects = subjects?.slice(12 * (page - 1), 12 * page);
  const pages = subjects ? Math.ceil(subjects.length / 12) : 0;

  return (
    <>
      {subjects && displayedSubjects ? (
        <>
          <div className='mx-auto my-5 grid grid-cols-3 justify-between gap-3'>
            {subjects.length === 0 ? (
              <p className='col-span-3 text-center'>
                Ingen fag passet søket ditt
              </p>
            ) : (
              displayedSubjects.map((subject) => (
                <SubjectCard
                  key={subject.code}
                  code={subject.code}
                  title={subject.title}
                  favorite={
                    (userData?.favoriteSubjects ?? []).includes(subject.code) ||
                    false
                  }
                  notes={subject.notes}
                  favorites={subject.favorites}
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
        <SubjectDisplaySkeleton />
      )}
    </>
  );
}

export { SubjectDisplay };
