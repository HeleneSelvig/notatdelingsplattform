import { NoteCardSkeleton } from '@/components/notater/NoteCardSkeleton';
import { PaginationCarouselSkeleton } from '@/components/ui/PaginationCarouselSkeleton';

function NoteDisplaySkeleton() {
  return (
    <>
      <div className='mx-auto my-5 grid grid-cols-3 justify-between gap-3'>
        <NoteCardSkeleton />
        <NoteCardSkeleton />
        <NoteCardSkeleton />
        <NoteCardSkeleton />
        <NoteCardSkeleton />
        <NoteCardSkeleton />
        <NoteCardSkeleton />
        <NoteCardSkeleton />
        <NoteCardSkeleton />
        <NoteCardSkeleton />
        <NoteCardSkeleton />
        <NoteCardSkeleton />
      </div>
      <PaginationCarouselSkeleton className='mx-auto' />
    </>
  );
}

export { NoteDisplaySkeleton };
