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
    <Select {...props} defaultValue='none'>
      <SelectTrigger className='w-36'>
        <SelectValue defaultValue='none' />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectItem value='none'>{<span>Sorter etter ...</span>}</SelectItem>
          <SelectItem value='favorites(desc)'>
            {
              <div className='flex items-center gap-1'>
                <span>Favoritter</span>
                <MoveDownIcon className='size-4' />
              </div>
            }
          </SelectItem>
          <SelectItem value='favorites(asc)'>
            {
              <div className='flex items-center gap-1'>
                <span>Favoritter</span>
                <MoveUpIcon className='size-4' />
              </div>
            }
          </SelectItem>
          <SelectItem value='notes(desc)'>
            {
              <div className='flex items-center gap-1'>
                <span>Notater</span>
                <MoveDownIcon className='size-4' />
              </div>
            }
          </SelectItem>
          <SelectItem value='notes(asc)'>
            {
              <div className='flex items-center gap-1'>
                <span>Notater</span>
                <MoveUpIcon className='size-4' />
              </div>
            }
          </SelectItem>
          <SelectItem value='alphabetical(asc)'>
            {<span>A ... Z</span>}
          </SelectItem>
          <SelectItem value='alphabetical(desc)'>
            {<span>Z ... A</span>}
          </SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}

export { SortBy };
