import { Card } from '@/components/ui/Card';
import { StarIcon } from 'lucide-react';
import { Button } from '../ui/Button';

type SubejctCardProps = {
  title: string;
  favourite: boolean;
  notes: number;
  favourites: number;
};

function SubjectCard({
  title,
  favourite,
  notes,
  favourites,
}: SubejctCardProps) {
  return (
    <Card className='h-36 w-72 p-3'>
      <div className='flex items-center justify-between'>
        <h2>{title}</h2>
        <Button variant='ghost'>
          <StarIcon
            strokeWidth={favourite ? 0 : 2}
            fill={favourite ? 'yellow' : 'none'}
          />
        </Button>
      </div>
      <span>{notes}</span>
    </Card>
  );
}

export { SubjectCard };
