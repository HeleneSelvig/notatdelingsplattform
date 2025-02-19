'use client';

import { SortBy, SortCondition } from '@/components/notaterFag/SortBy';
import { SubjectDisplay } from '@/components/notaterFag/SubjectDisplay';
import { SearchBar } from '@/components/ui/SearchBar';
import {
  parseAsInteger,
  parseAsString,
  parseAsStringEnum,
  useQueryState,
} from 'nuqs';

type NotesOverviewProps = {
  code: string;
};

function NotesOverview({ code }: NotesOverviewProps) {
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
        <SortBy
          value={sortBy}
          onValueChange={(value: SortCondition) => {
            setSortBy(value);
          }}
        />
      </div>
      <SubjectDisplay
        code={code}
        searchTerm={searchTerm}
        sortBy={sortBy}
        page={page}
        setPage={setPage}
      />
    </div>
  );
}

export { NotesOverview };
