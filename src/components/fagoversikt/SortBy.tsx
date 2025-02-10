import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/Select';
import { MoveDownIcon, MoveUpIcon } from 'lucide-react';
import type { ComponentPropsWithoutRef } from 'react';

type SortByProps = ComponentPropsWithoutRef<typeof Select>;

function SortBy({ ...props }: SortByProps) {
  return (
    <Select {...props}>
      <SelectTrigger className='w-36'>
        <SelectValue placeholder='Sorter etter ...' />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>Sorter Etter</SelectLabel>
          <SelectItem className='flex items-center' value='favorites (desc)'>
            {
              <div className='flex items-center gap-1'>
                <span>Favoritter</span>
                <MoveDownIcon className='size-4' />
              </div>
            }
          </SelectItem>
          <SelectItem value='favorites (asc)'>
            {
              <div className='flex items-center gap-1'>
                <span>Favoritter</span>
                <MoveUpIcon className='size-4' />
              </div>
            }
          </SelectItem>
          <SelectItem value='notes (desc)'>
            {
              <div className='flex items-center gap-1'>
                <span>Notater</span>
                <MoveDownIcon className='size-4' />
              </div>
            }
          </SelectItem>
          <SelectItem value='notes (asc)'>
            {
              <div className='flex items-center gap-1'>
                <span>Notater</span>
                <MoveUpIcon className='size-4' />
              </div>
            }
          </SelectItem>
          <SelectItem value='alphabetical (asc)'>
            {<span>A ... Z</span>}
          </SelectItem>
          <SelectItem value='alphabetical (desc)'>
            {<span>Z ... A</span>}
          </SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}

export { SortBy };
