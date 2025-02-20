import { SortSubjectsBy } from '@/components/fagoversikt/SortSubjectsBy';
import { SubjectDisplaySkeleton } from '@/components/fagoversikt/SubjectDisplaySkeleton';
import { SearchBar } from '@/components/ui/SearchBar';

export default function SubjectsLoading() {
  return (
    <div className='mx-auto mt-5 w-3/4'>
      <div className='mx-auto flex w-3/4 gap-3'>
        <SearchBar placeholder='Søk etter fag ...' />
        <SortSubjectsBy />
      </div>
      <SubjectDisplaySkeleton />
    </div>
  );
}
