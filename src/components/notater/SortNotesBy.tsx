import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/Select';
import { MoveDownIcon, MoveUpIcon } from 'lucide-react';
import type { ComponentPropsWithoutRef } from 'react';

enum SortCondition {
  None = 'ingen',
  FavoritesAsc = 'favoritter-økende',
  FavoritesDesc = 'favoritter-synkende',
  AlphabeticalAsc = 'alfabetisk',
  AlphabeticalDesc = 'alfabetisk-omvendt',
  RatingAsc = 'rating-økende',
  RatingDesc = 'rating-synkende',
}

type SortNotesByProps = {
  value?: SortCondition;
  onValueChange?: (value: SortCondition) => void;
} & ComponentPropsWithoutRef<typeof Select>;

function SortNotesBy({ value, onValueChange, ...props }: SortNotesByProps) {
  return (
    <Select
      value={value}
      onValueChange={onValueChange}
      {...props}
      defaultValue={SortCondition.None}
    >
      <SelectTrigger className='w-36'>
        <SelectValue defaultValue={SortCondition.None} />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectItem value={SortCondition.None}>
            {<span>Sorter etter ...</span>}
          </SelectItem>
          <SelectItem value={SortCondition.FavoritesDesc}>
            {
              <div className='flex items-center gap-1'>
                <span>Favoritter</span>
                <MoveDownIcon className='size-4' />
              </div>
            }
          </SelectItem>
          <SelectItem value={SortCondition.FavoritesAsc}>
            {
              <div className='flex items-center gap-1'>
                <span>Favoritter</span>
                <MoveUpIcon className='size-4' />
              </div>
            }
          </SelectItem>
          <SelectItem value={SortCondition.RatingDesc}>
            {
              <div className='flex items-center gap-1'>
                <span>Rating</span>
                <MoveDownIcon className='size-4' />
              </div>
            }
          </SelectItem>
          <SelectItem value={SortCondition.RatingAsc}>
            {
              <div className='flex items-center gap-1'>
                <span>Rating</span>
                <MoveUpIcon className='size-4' />
              </div>
            }
          </SelectItem>

          <SelectItem value={SortCondition.AlphabeticalAsc}>
            {<span>A ... Z</span>}
          </SelectItem>
          <SelectItem value={SortCondition.AlphabeticalDesc}>
            {<span>Z ... A</span>}
          </SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}

export { SortNotesBy, SortCondition };
