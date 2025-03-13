'use client';

import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Link } from '@/components/ui/Link';
import { HeartIcon, StarIcon, StickyNoteIcon } from 'lucide-react';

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
    <Card className='flex h-36 justify-between p-3 duration-300 hover:scale-[1.025]'>
      <Link
        href={`/notater/${code}`}
        variant='none'
        className='block h-full w-full whitespace-normal'
      >
        <div className='flex flex-col gap-1'>
          <h2>{code}</h2>
          <h3>{title}</h3>
          <div className='mt-1 flex items-center gap-1'>
            <StickyNoteIcon />
            <span>{notes}</span>
          </div>
        </div>
      </Link>
      <div className='flex min-w-8 flex-col items-center'>
        <Button variant='ghost' size='sm-icon'>
          <HeartIcon fill={favorite ? 'red' : 'none'} />
        </Button>
        <span>{favorites}</span>
      </div>
    </Card>
  );
}

export { SubjectCard };
