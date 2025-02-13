import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Skeleton } from '@/components/ui/Skeleton';
import { StarIcon, StickyNoteIcon } from 'lucide-react';

function SubjectCardSkeleton() {
  return (
    <Card className='flex h-36 w-80 justify-between p-3 duration-300 hover:scale-[1.025]'>
      <div className='flex flex-col gap-1'>
        <Skeleton className='h-6 w-28' />
        <Skeleton className='h-[18px] w-44' />
        <div className='mt-1 flex items-center gap-1'>
          <StickyNoteIcon />
          <Skeleton className='h-5 w-8' />
        </div>
      </div>
      <div className='flex min-w-8 flex-col items-center'>
        <Button variant='ghost' size='sm-icon'>
          <StarIcon />
        </Button>
        <Skeleton className='h-5 w-8' />
      </div>
    </Card>
  );
}

export { SubjectCardSkeleton };
