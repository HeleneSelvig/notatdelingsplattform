import { SortBy } from '@/components/notaterFag/SortBy';
import { SubjectDisplaySkeleton } from '@/components/notaterFag/SubjectDisplaySkeleton';
import { SearchBar } from '@/components/ui/SearchBar';

export default function SubjectsLoading() {
  return (
    <div className='mx-auto mt-5 w-3/4'>
      <div className='mx-auto flex w-3/4 gap-3'>
        <SearchBar placeholder='Søk etter notat ...' />
        <SortBy />
      </div>
      <SubjectDisplaySkeleton />
    </div>
  );
}
