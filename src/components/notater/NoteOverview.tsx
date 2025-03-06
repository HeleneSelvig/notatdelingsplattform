'use client';

import { NoteDisplay } from '@/components/notater/NoteDisplay';
import { SortCondition, SortNotesBy } from '@/components/notater/SortNotesBy';
import { Button } from '@/components/ui/Button';
import { SearchBar } from '@/components/ui/SearchBar';
import { createNote } from '@/lib/firebase/database/note';
import { useUser } from '@/lib/providers/UserContext';
import { useRouter } from 'next/navigation';
import {
  parseAsInteger,
  parseAsString,
  parseAsStringEnum,
  useQueryState,
} from 'nuqs';

type NoteOverviewProps = {
  subjectCode: string;
};

function NoteOverview({ subjectCode }: NoteOverviewProps) {
  const user = useUser();
  const router = useRouter();

  const [searchTerm, setSearchTerm] = useQueryState(
    'søk',
    parseAsString.withDefault(''),
  );
  const [sortBy, setSortBy] = useQueryState(
    'sorter',
    parseAsStringEnum<SortCondition>(Object.values(SortCondition)).withDefault(
      SortCondition.None,
    ),
  );
  const [page, setPage] = useQueryState('side', parseAsInteger.withDefault(1));

  return (
    <div className='mx-auto mt-5 w-3/4'>
      <div className='flex justify-between'>
        <div className='flex w-3/4 gap-3'>
          <SearchBar
            placeholder='Søk etter notater ...'
            value={searchTerm}
            onChange={(event) => {
              setSearchTerm(event.target.value);
            }}
          />
          <SortNotesBy
            value={sortBy}
            onValueChange={(value: SortCondition) => {
              setSortBy(value);
            }}
          />
        </div>
        <Button
          onClick={async () => {
            user &&
              router.push(
                `/notat/${await createNote({ uid: user.uid, subjectCode: subjectCode })}`,
              );
          }}
        >
          Opprett notat
        </Button>
      </div>
      <NoteDisplay
        subjectCode={subjectCode}
        searchTerm={searchTerm}
        sortBy={sortBy}
        page={page}
        setPage={setPage}
      />
    </div>
  );
}

export { NoteOverview };
