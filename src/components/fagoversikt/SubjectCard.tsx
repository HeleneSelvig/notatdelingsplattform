import { Card } from '@/components/ui/Card';
import { StarIcon, StickyNoteIcon } from 'lucide-react';
import { Button } from '../ui/Button';

type SubejctCardProps = {
  code: string;
  title: string;
  favourite: boolean;
  notes: number;
  favourites: number;
};

function SubjectCard({
  code,
  title,
  favourite,
  notes,
  favourites,
}: SubejctCardProps) {
  return (
    <Card className='flex h-36 w-80 justify-between p-3 duration-300 hover:scale-[1.025]'>
      <div className='flex flex-col'>
        <h2>{code}</h2>
        <h3 className='leading-none'>{title}</h3>
        <div className='flex items-center gap-1 pt-2'>
          <StickyNoteIcon />
          <span>{notes}</span>
        </div>
      </div>
      <div className='flex min-w-8 flex-col items-center'>
        <Button variant='ghost' size='sm-icon'>
          <StarIcon fill={favourite ? 'yellow' : 'none'} />
        </Button>
        <span>{favourites}</span>
      </div>
    </Card>
  );
}

export { SubjectCard };
