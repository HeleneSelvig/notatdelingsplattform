import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/Select';
import type { ComponentPropsWithoutRef } from 'react';

enum TagCondition {
  None = 'ingen',
  Eksamensnotat = 'Eksamensnotat',
  Øving = 'Øving',
  Forelesning = 'Forelesning',
  Oppgave = 'Oppgave',
  Lab = 'Lab',
  Prosjekt = 'Prosjekt',
}

type SortNotesByProps = {
  value?: TagCondition;
  onValueChange?: (value: TagCondition) => void;
} & ComponentPropsWithoutRef<typeof Select>;

function SortNotesTag({ value, onValueChange, ...props }: SortNotesByProps) {
  return (
    <Select
      value={value}
      onValueChange={onValueChange}
      {...props}
      defaultValue={TagCondition.None}
    >
      <SelectTrigger className='w-36'>
        <SelectValue defaultValue={TagCondition.None} />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectItem value={TagCondition.None}>
            {<span>Velg Tag ...</span>}
          </SelectItem>
          <SelectItem value={TagCondition.Eksamensnotat}>
            {
              <div className='flex items-center gap-1'>
                <span>Eksamensnotat</span>
              </div>
            }
          </SelectItem>
          <SelectItem value={TagCondition.Øving}>
            {
              <div className='flex items-center gap-1'>
                <span>Øving</span>
              </div>
            }
          </SelectItem>
          <SelectItem value={TagCondition.Forelesning}>
            {
              <div className='flex items-center gap-1'>
                <span>Forelesning</span>
              </div>
            }
          </SelectItem>
          <SelectItem value={TagCondition.Oppgave}>
            {
              <div className='flex items-center gap-1'>
                <span>Oppgave</span>
              </div>
            }
          </SelectItem>

          <SelectItem value={TagCondition.Lab}>{<span>Lab</span>}</SelectItem>
          <SelectItem value={TagCondition.Prosjekt}>
            {<span>Prosjekt</span>}
          </SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}

export { SortNotesTag, TagCondition };
