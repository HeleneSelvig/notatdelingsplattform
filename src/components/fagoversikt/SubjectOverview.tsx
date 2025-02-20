'use client';

import {
  SortCondition,
  SortSubjectsBy,
} from '@/components/fagoversikt/SortSubjectsBy';
import { SubjectDisplay } from '@/components/fagoversikt/SubjectDisplay';
import { SearchBar } from '@/components/ui/SearchBar';
import {
  parseAsInteger,
  parseAsString,
  parseAsStringEnum,
  useQueryState,
} from 'nuqs';

function SubjectOverview() {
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
          placeholder='Søk etter fag ...'
          value={searchTerm}
          onChange={(event) => {
            setSearchTerm(event.target.value);
          }}
        />
        <SortSubjectsBy
          value={sortBy}
          onValueChange={(value: SortCondition) => {
            setSortBy(value);
          }}
        />
      </div>
      <SubjectDisplay
        searchTerm={searchTerm}
        sortBy={sortBy}
        page={page}
        setPage={setPage}
      />
    </div>
  );
}

export { SubjectOverview };
