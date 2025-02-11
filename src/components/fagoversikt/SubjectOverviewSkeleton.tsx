import { SearchBar } from '../ui/SearchBar';
import { SortBy } from './SortBy';
import { SubjectCardSkeleton } from './SubjectCardSkeleton';

function SubjectOverviewSkeleton() {
  return (
    <div className='mx-auto mt-5 w-3/4'>
      <div className='mx-auto flex w-3/4 gap-3'>
        <SearchBar placeholder='Søk etter fag ...' />
        <SortBy />
      </div>
      <div className='mx-auto mt-5 grid grid-cols-3 justify-between gap-3'>
        <SubjectCardSkeleton />
        <SubjectCardSkeleton />
        <SubjectCardSkeleton />
        <SubjectCardSkeleton />
        <SubjectCardSkeleton />
        <SubjectCardSkeleton />
        <SubjectCardSkeleton />
        <SubjectCardSkeleton />
        <SubjectCardSkeleton />
        <SubjectCardSkeleton />
        <SubjectCardSkeleton />
        <SubjectCardSkeleton />
      </div>
    </div>
  );
}

export { SubjectOverviewSkeleton };
