import { SortBy } from '@/components/fagoversikt/SortBy';
import { SubjectCardSkeleton } from '@/components/fagoversikt/SubjectCardSkeleton';
import { PaginationCarouselSkeleton } from '@/components/ui/PaginationCarouselSkeleton';
import { SearchBar } from '@/components/ui/SearchBar';

export default function SubjectsLoading() {
  return (
    <div className='mx-auto mt-5 w-3/4'>
      <div className='mx-auto flex w-3/4 gap-3'>
        <SearchBar placeholder='Søk etter fag ...' />
        <SortBy />
      </div>
      <div className='mx-auto my-5 grid grid-cols-3 justify-between gap-3'>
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
      <PaginationCarouselSkeleton className='mx-auto' />
    </div>
  );
}
