import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { StarIcon, StickyNoteIcon } from 'lucide-react';

type SubejctCardProps = {
  code: string;
  title: string;
  favorite: boolean;
  notes: number;
  favorites: number;
};

function SubjectCard({
  code,
  title,
  favorite,
  notes,
  favorites,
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
          <StarIcon fill={favorite ? 'yellow' : 'none'} />
        </Button>
        <span>{favorites}</span>
      </div>
    </Card>
  );
}

export { SubjectCard };
