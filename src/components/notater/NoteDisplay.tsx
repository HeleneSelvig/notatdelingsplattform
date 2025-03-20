'use client';

import { NoteCard } from '@/components/notater/NoteCard';
import { SortCondition } from '@/components/notater/SortNotesBy';
import { PaginationCarousel } from '@/components/ui/PaginationCarousel';
import { type Notes, getNotes } from '@/lib/firebase/database/notes';
import { type User, getUserData } from '@/lib/firebase/database/user';
import { useUser } from '@/lib/providers/UserContext';
import { Tag } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Separator } from '../ui/Separator';
import { SubjectComments } from './Comments';
import { NoteDisplaySkeleton } from './NoteDisplaySkeleton';
import { TagCondition } from './SortNotesTag';

type NoteDisplayProps = {
  subjectCode: string;
  searchTerm: string;
  sortBy: string;
  sortTag: string;
  page: number;
  showFavorites: boolean;
  setPage: (page: number) => void;
};

function NoteDisplay({
  subjectCode,
  searchTerm,
  sortBy,
  sortTag,
  page,
  showFavorites,
  setPage,
}: NoteDisplayProps) {
  const user = useUser();
  const [userData, setUserData] = useState<User | null>(null);

  useEffect(() => {
    (async () => {
      user && setUserData(await getUserData({ uid: user.uid }));
    })();
  }, [user]);

  const [allNotes, setAllNotes] = useState<Notes | null>(null);

  useEffect(() => {
    (async () => {
      subjectCode && setAllNotes(await getNotes({ subjectCode: subjectCode }));
    })();
  }, [subjectCode]);

  // Sets filtered and sorted list of subjects
  function getNoteList() {
    if (!allNotes) return null;
    let noteList = allNotes;
    // Filter out subjects not matcing search term
    noteList = noteList.filter((note) => {
      return note.title.toLowerCase().includes(searchTerm.toLowerCase());
    });

    //Filter on favorites
    if (showFavorites && userData) {
      noteList = noteList.filter((note) =>
        userData.favoriteNotes.includes(note.id),
      );
    }
    //Filter on Tags
    noteList = noteList.filter((note) => {
      switch (sortTag) {
        case TagCondition.Eksamensnotat:
          return note.tag === TagCondition.Eksamensnotat;
        case TagCondition.Forelesning:
          return note.tag === TagCondition.Forelesning;
        case TagCondition.Oppgave:
          return note.tag === TagCondition.Oppgave;
        case TagCondition.Lab:
          return note.tag === TagCondition.Lab;
        case TagCondition.Prosjekt:
          return note.tag === TagCondition.Prosjekt;
        case TagCondition.Øving:
          return note.tag === TagCondition.Øving;
        default:
          return true;
      }
    });
    // Sort list by selected condition
    noteList = noteList.sort((n1, n2) => {
      switch (sortBy) {
        case SortCondition.AlphabeticalAsc:
          return n1.subjectCode.localeCompare(n2.subjectCode);
        case SortCondition.AlphabeticalDesc:
          return n2.subjectCode.localeCompare(n1.subjectCode);
        case SortCondition.RatingAsc:
          return n1.rating - n2.rating;
        case SortCondition.RatingDesc:
          return n2.rating - n1.rating;
        case SortCondition.FavoritesAsc:
          return n1.favorites - n2.favorites;
        case SortCondition.FavoritesDesc:
          return n2.favorites - n1.favorites
        default:
          return 0;
      }
    });
    return noteList;
  }

  const notes = getNoteList();
  const displayedNotes = notes?.slice(12 * (page - 1), 12 * page);
  const pages = notes ? Math.ceil(notes.length / 12) : 0;

  return (
    <>
      {allNotes && notes && displayedNotes ? (
        <>
          <div className='mx-auto my-5 grid grid-cols-3 justify-between gap-3'>
            {notes.length === 0 ? (
              <p className='col-span-3 text-center'>
                {allNotes.length === 0
                  ? `Det finnes ingen notater for ${subjectCode}`
                  : `Ingen av notatene for ${subjectCode} passet søket ditt`}
              </p>
            ) : (
              displayedNotes.map((note) => (
                <NoteCard
                  key={note.id}
                  id={note.id}
                  owned={note.uid === user?.uid}
                  title={note.title}
                  favorite={
                    (userData?.favoriteNotes ?? []).includes(note.id) || false
                  }
                  favorites={note.favorites}
                  rating={note.rating}
                  tag={note.tag}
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
        <NoteDisplaySkeleton />
      )}
      <Separator className='my-3' />
      <SubjectComments subjectCode={subjectCode} />
    </>
  );
}

export { NoteDisplay };
