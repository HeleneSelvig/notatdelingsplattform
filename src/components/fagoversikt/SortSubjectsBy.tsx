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
  NotesAsc = 'notater-økende',
  NotesDesc = 'notater-synkende',
  AlphabeticalAsc = 'alfabetisk',
  AlphabeticalDesc = 'alfabetisk-omvendt',
}

type SortSubjectsByProps = {
  value?: SortCondition;
  onValueChange?: (value: SortCondition) => void;
} & ComponentPropsWithoutRef<typeof Select>;

function SortSubjectsBy({
  value,
  onValueChange,
  ...props
}: SortSubjectsByProps) {
  return (
    <Select
      value={value}
      onValueChange={onValueChange}
      {...props}
      defaultValue={SortCondition.None}
    >
      <SelectTrigger className='w-36'>
        <SelectValue defaultValue='none' />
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
          <SelectItem value={SortCondition.NotesDesc}>
            {
              <div className='flex items-center gap-1'>
                <span>Notater</span>
                <MoveDownIcon className='size-4' />
              </div>
            }
          </SelectItem>
          <SelectItem value={SortCondition.NotesAsc}>
            {
              <div className='flex items-center gap-1'>
                <span>Notater</span>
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

export { SortSubjectsBy, SortCondition };
