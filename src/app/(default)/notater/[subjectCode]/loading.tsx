import { NoteDisplaySkeleton } from '@/components/notater/NoteDisplaySkeleton';
import { SortNotesBy } from '@/components/notater/SortNotesBy';
import { Button } from '@/components/ui/Button';
import { SearchBar } from '@/components/ui/SearchBar';

export default function SubjectsLoading() {
  return (
    <div className='mx-auto mt-5 w-3/4'>
      <div className='flex justify-between'>
        <div className='flex w-3/4 gap-3'>
          <SearchBar placeholder='Søk etter notater ...' />
          <SortNotesBy />
        </div>
        <Button>Opprett notat</Button>
      </div>
      <NoteDisplaySkeleton />
    </div>
  );
}
