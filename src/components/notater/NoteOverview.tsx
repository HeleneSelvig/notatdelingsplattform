'use client';

import { NoteDisplay } from '@/components/notater/NoteDisplay';
import { SortCondition, SortNotesBy } from '@/components/notater/SortNotesBy';
import { SortNotesTag, TagCondition } from '@/components/notater/SortNotesTag';
import { Button } from '@/components/ui/Button';
import { Label } from '@/components/ui/Label';
import { SearchBar } from '@/components/ui/SearchBar';
import { Switch } from '@/components/ui/Switch';
import { createNote } from '@/lib/firebase/database/note';
import { useUser } from '@/lib/providers/UserContext';
import { useRouter } from 'next/navigation';
import {
  parseAsBoolean,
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
  const [sortTag, setSortTag] = useQueryState(
    'tag',
    parseAsStringEnum<TagCondition>(Object.values(TagCondition)).withDefault(
      TagCondition.None,
    ),
  );
  const [showFavorites, setShowFavorites] = useQueryState(
    'showFavorites',
    parseAsBoolean.withDefault(false),
  );
  const [page, setPage] = useQueryState('side', parseAsInteger.withDefault(1));

  return (
    <div className='mx-auto mt-5 w-3/4'>
      <div className='flex items-center justify-between'>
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
          <SortNotesTag
            value={sortTag}
            onValueChange={(value: TagCondition) => {
              setSortTag(value);
            }}
          />
        </div>
        <div>
          <Switch
            id='showFavorites'
            checked={showFavorites}
            onCheckedChange={setShowFavorites}
            disabled={!user}
          />
          <Label htmlFor='showFavorites'>Vis favoritter</Label>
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
        sortTag={sortTag}
        page={page}
        showFavorites={showFavorites}
        setPage={setPage}
      />
    </div>
  );
}

export { NoteOverview };
