'use client';

import {
  SortCondition,
  SortSubjectsBy,
} from '@/components/fagoversikt/SortSubjectsBy';
import { SubjectDisplay } from '@/components/fagoversikt/SubjectDisplay';
import { SearchBar } from '@/components/ui/SearchBar';
import {
  parseAsBoolean,
  parseAsInteger,
  parseAsString,
  parseAsStringEnum,
  useQueryState,
} from 'nuqs';
import { Label } from '../ui/Label';
import { Switch } from '../ui/Switch';
import { useUser } from '@/lib/providers/UserContext';

function SubjectOverview() {
  const user = useUser();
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
    'showFavorites',
    parseAsBoolean.withDefault(false),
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
        <div>
          <Switch
            id='showFavorites'
            checked={showFavorites}
            onCheckedChange={setShowFavorites}
            disabled={!user}
          />
          <Label htmlFor='showFavorites'>Vis favoritter</Label>
        </div>
      </div>
      <SubjectDisplay
        searchTerm={searchTerm}
        sortBy={sortBy}
        page={page}
        showFavorites={showFavorites}
        setPage={setPage}
      />
    </div>
  );
}

export { SubjectOverview };
