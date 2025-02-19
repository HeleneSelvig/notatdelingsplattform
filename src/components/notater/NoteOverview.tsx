'use client';

import { SortNotesBy, SortCondition } from '@/components/notater/SortNotesBy';
import { NoteDisplay } from '@/components/notater/NoteDisplay';
import { SearchBar } from '@/components/ui/SearchBar';
import {
  parseAsInteger,
  parseAsString,
  parseAsStringEnum,
  useQueryState,
} from 'nuqs';

type NoteOverviewProps = {
  code: string;
};

function NoteOverview({ code }: NoteOverviewProps) {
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
      <div className='mx-auto flex w-3/4 gap-3'>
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
      <NoteDisplay
        code={code}
        searchTerm={searchTerm}
        sortBy={sortBy}
        page={page}
        setPage={setPage}
      />
    </div>
  );
}

export { NoteOverview };
