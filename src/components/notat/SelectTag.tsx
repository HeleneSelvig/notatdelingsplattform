'use client';

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/Select';
import { type Tag, tags } from '@/lib/firebase/database/tags';
import type { ComponentPropsWithoutRef } from 'react';

// Bruk enum-typen i props for å sikre at kun de definerte verdiene brukes
type SelectTagsByProps = {
  value: Tag;
  onValueChange: (value: Tag) => void;
} & ComponentPropsWithoutRef<typeof Select>;

function SelectTag({ value, onValueChange, ...props }: SelectTagsByProps) {
  return (
    <Select
      value={value}
      onValueChange={onValueChange}
      {...props}
      defaultValue='none'
    >
      <SelectTrigger className='w-36'>
        <SelectValue defaultValue='none' />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          {tags.map((tagValue) => (
            <SelectItem key={tagValue} value={tagValue}>
              {tagValue === 'none' ? (
                <span>Velg Tag ...</span>
              ) : (
                <span>{tagValue}</span>
              )}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}

export { SelectTag };
