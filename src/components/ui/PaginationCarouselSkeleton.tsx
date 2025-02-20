import { Skeleton } from '@/components/ui/Skeleton';
import { cx } from '@/lib/utils';
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  ChevronsLeftIcon,
  ChevronsRightIcon,
} from 'lucide-react';

function PaginationCarouselSkeleton({ className }: { className?: string }) {
  return (
    <div className={cx('flex w-fit flex-col gap-1', className)}>
      <div className='flex gap-1'>
        <ChevronsLeftIcon className='m-3 size-4' />
        <ChevronLeftIcon className='m-3 size-4' />
        <Skeleton className='size-10' />
        <Skeleton className='size-10' />
        <Skeleton className='size-10' />
        <Skeleton className='size-10' />
        <ChevronRightIcon className='m-3 size-4' />
        <ChevronsRightIcon className='m-3 size-4' />
      </div>
      <Skeleton className='mx-auto h-5 w-12' />
    </div>
  );
}

export { PaginationCarouselSkeleton };
