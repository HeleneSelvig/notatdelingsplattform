'use client';

import { Switch } from '@/components/ui/Switch';
import { NoteDisplay } from '@/components/notater/NoteDisplay';
import { SortCondition, SortNotesBy } from '@/components/notater/SortNotesBy';
import { Button } from '@/components/ui/Button';
import { SearchBar } from '@/components/ui/SearchBar';
import { createNote } from '@/lib/firebase/database/note';
import { useRouter } from 'next/navigation';
import {
  parseAsBoolean,
  parseAsInteger,
  parseAsString,
  parseAsStringEnum,
  useQueryState,
} from 'nuqs';
import { Label } from '@radix-ui/react-label';

type NoteOverviewProps = {
  subjectCode: string;
};

function NoteOverview({ subjectCode }: NoteOverviewProps) {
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
  const [showFavorites, setShowFavorites] = useQueryState(
    "showFavorites",
    parseAsBoolean.withDefault(false),
  );
  const [page, setPage] = useQueryState('side', parseAsInteger.withDefault(1));

  return (
    <div className='mx-auto mt-5 w-3/4'>
      <div className='flex justify-between items-center'>
        <div className='flex w-4/6 gap-3'>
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
        <div>
          <Switch
          id="showFavorites"
          checked={showFavorites}
          onCheckedChange={setShowFavorites}/>
          <Label htmlFor="showFavorites">
            Vis favoritter
          </Label>
        </div>
        <Button
          onClick={async () => {
            router.push(
              `/notat/${await createNote({ subjectCode: subjectCode })}`,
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
        showFavorites ={showFavorites}
        setPage={setPage}
      />
    </div>
  );
}

export { NoteOverview };
