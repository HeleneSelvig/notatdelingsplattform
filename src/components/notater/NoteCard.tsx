'use client';

import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Link } from '@/components/ui/Link';
import { favoriteNote } from '@/lib/firebase/database/note';
import { useUser } from '@/lib/providers/UserContext';
import { StarIcon } from 'lucide-react';
import { useState } from 'react';
import { useState } from 'react';

type notatCardProps = {
  id: string;
  title: string;
  favorite: boolean;
  favorites: number;
  rating: number;
};

function NoteCard({ id, title, favorite, favorites, rating }: notatCardProps) {
function NoteCard({ id, title, favorite, favorites, rating }: notatCardProps) {
  const user = useUser();

  const [isFavorite, setIsFavorite] = useState(favorite);
  const [amountFavorites, setAmountFavorites] = useState(favorites);

  const [isFavorite, setIsFavorite] = useState(favorite);
  const [amountFavorites, setAmountFavorites] = useState(favorites);

  return (
    <Card className='flex h-36 justify-between p-3 duration-300 hover:scale-[1.025]'>
      <Link
        href={`/notat/${id}`}
        variant='none'
        className='block h-full w-full whitespace-normal'
      >
        <div className='flex flex-col gap-1'>
          <h2>{title}</h2>
          <h3>[Beskrivelse]</h3>
          <div className='mt-1 flex items-center gap-1'>
            <span>Rating: {rating}</span>
          </div>
        </div>
        href={`/notat/${id}`}
        variant='none'
        className='block h-full w-full whitespace-normal'
      >
        <div className='flex flex-col gap-1'>
          <h2>{title}</h2>
          <h3>[Beskrivelse]</h3>
          <div className='mt-1 flex items-center gap-1'>
            <span>Rating: {rating}</span>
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
              await favoriteNote({
                id: id,
                uid: user.uid,
              });
            }
          }
          }
        >
          <StarIcon fill={isFavorite ? 'yellow' : 'none'} />
          <StarIcon fill={isFavorite ? 'yellow' : 'none'} />
        </Button>
        <span>{amountFavorites}</span>
        <span>{amountFavorites}</span>
      </div>
    </Card>
  );
}

export { NoteCard };
