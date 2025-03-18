'use client';

import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Link } from '@/components/ui/Link';
import { favoriteSubject } from '@/lib/firebase/database/subject';
import { useUser } from '@/lib/providers/UserContext';
import { StarIcon, StickyNoteIcon } from 'lucide-react';
import { useState } from 'react';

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
  const user = useUser();

  const [isFavorite, setIsFavorite] = useState(favorite);
  const [amountFavorites, setAmountFavorites] = useState(favorites);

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
        <Button
          variant='ghost'
          size='sm-icon'
          onClick={async () => {
            if (user) {
              setAmountFavorites(amountFavorites + (isFavorite ? -1 : 1));
              setIsFavorite(!isFavorite);
              await favoriteSubject(code, user.uid);
            }
          }}
        >
          <StarIcon fill={isFavorite ? 'yellow' : 'none'} />
        </Button>
        <span>{amountFavorites}</span>
      </div>
    </Card>
  );
}

export { SubjectCard };
