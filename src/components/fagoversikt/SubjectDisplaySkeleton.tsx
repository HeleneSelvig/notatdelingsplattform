import { SubjectCardSkeleton } from '@/components/fagoversikt/SubjectCardSkeleton';
import { PaginationCarouselSkeleton } from '@/components/ui/PaginationCarouselSkeleton';

function SubjectDisplaySkeleton() {
  return (
    <>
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
    </>
  );
}

export { SubjectDisplaySkeleton };
