import { SortNotesBy } from '@/components/notater/SortNotesBy';
import { NoteDisplaySkeleton } from '@/components/notater/NoteDisplaySkeleton';
import { SearchBar } from '@/components/ui/SearchBar';

export default function SubjectsLoading() {
  return (
    <div className='mx-auto mt-5 w-3/4'>
      <div className='mx-auto flex w-3/4 gap-3'>
        <SearchBar placeholder='Søk etter notat ...' />
        <SortNotesBy />
      </div>
      <NoteDisplaySkeleton />
    </div>
  );
}
