'use client';

import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Link } from '@/components/ui/Link';
import { favoriteNote } from '@/lib/firebase/database/note';
import { useUser } from '@/lib/providers/UserContext';
import { StarIcon } from 'lucide-react';

type notatCardProps = {
  id: string;
  title: string;
  content: string;
  favorite: boolean;
  favorites: number;
  rating: number;
};

function NoteCard({
  id,
  title,
  content,
  favorite,
  favorites,
  rating,
}: notatCardProps) {
  const user = useUser();

  return (
    <Link
      href={`/notat/${id}`}
      variant='none'
      className='block whitespace-normal'
    >
      <Card className='flex h-36 justify-between p-3 duration-300 hover:scale-[1.025]'>
        <div className='flex flex-col gap-1'>
          <h2>{title}</h2>
          <h3>{content}</h3>
          <div className='mt-1 flex items-center gap-1'>
            <span>Rating: {rating}</span>
          </div>
        </div>
        <div className='flex min-w-8 flex-col items-center'>
          <Button
            variant='ghost'
            size='sm-icon'
            onClick={async () =>
              user &&
              (await favoriteNote({
                id: id,
                uid: user.uid,
                favorite: !favorite,
              }))
            }
          >
            <StarIcon fill={favorite ? 'yellow' : 'none'} />
          </Button>
          <span>{favorites}</span>
        </div>
      </Card>
    </Link>
  );
}

export { NoteCard };
