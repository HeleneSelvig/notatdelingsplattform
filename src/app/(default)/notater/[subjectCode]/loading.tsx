import { SortNotesBy } from '@/components/notater/SortNotesBy';
import { NoteDisplaySkeleton } from '@/components/notater/NoteDisplaySkeleton';
import { SearchBar } from '@/components/ui/SearchBar';
import { Button } from '@/components/ui/Button';

export default function SubjectsLoading() {
  return (
    <div className='mx-auto mt-5 w-3/4'>
      <div className='flex justify-between'>
        <div className='w-3/4 flex gap-3'>
          <SearchBar
            placeholder='Søk etter notater ...'
          />
          <SortNotesBy
          />
        </div>
        <Button>
          Opprett notat
        </Button>
      </div>
      <NoteDisplaySkeleton />
    </div>
  );
}
