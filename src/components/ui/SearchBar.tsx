import { Input } from '@/components/ui/Input';
import { SearchIcon } from 'lucide-react';
import type { ComponentPropsWithoutRef } from 'react';

type SearchBarProps = ComponentPropsWithoutRef<typeof Input>;

function SearchBar({ ...props }: SearchBarProps) {
  return (
    <div className='relative flex flex-grow items-center'>
      <Input className='pr-8' {...props} />
      <SearchIcon className='absolute right-2 size-5' />
    </div>
  );
}

export { SearchBar };
