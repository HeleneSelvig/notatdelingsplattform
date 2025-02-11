import { SortCondition } from '@/components/fagoversikt/SortBy';
import { SubjectCard } from '@/components/fagoversikt/SubjectCard';
import { PaginationCarousel } from '@/components/ui/PaginationCarousel';
import { subjects } from '@/mock-data/subjects';

type SubjectDisplayProps = {
  searchTerm: string;
  sortBy: string;
  page: number;
  setPage: (page: number) => void;
};

function SubjectDisplay({
  searchTerm,
  sortBy,
  page,
  setPage,
}: SubjectDisplayProps) {
  // Returns list of subject to be displayed
  function getSubjectList() {
    let subjectList = subjects;
    // Filter out subjects not matcing search term
    subjectList = subjectList.filter((subject) => {
      return (
        subject.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
        subject.title.toLowerCase().includes(searchTerm.toLowerCase())
      );
    });
    // Sort list by selected condition
    subjectList = subjectList.sort((s1, s2) => {
      switch (sortBy) {
        case SortCondition.FavoritesAsc:
          return s1.favorites - s2.favorites;
        case SortCondition.FavoritesDesc:
          return s2.favorites - s1.favorites;
        case SortCondition.NotesAsc:
          return s1.notes - s2.notes;
        case SortCondition.NotesDesc:
          return s2.notes - s1.notes;
        case SortCondition.AlphabeticalAsc:
          return s1.code.localeCompare(s2.code);
        case SortCondition.AlphabeticalDesc:
          return s2.code.localeCompare(s1.code);
        default:
          return s1.id - s2.id;
      }
    });
    return subjectList;
  }

  const subjectList = getSubjectList();
  const displayedSubjects = subjectList.slice(
    12 * (page - 1),
    12 * (page - 1) + 12,
  );

  return (
    <>
      <div className='mx-auto my-5 grid grid-cols-3 justify-between gap-3'>
        {displayedSubjects.map((subject) => (
          <SubjectCard
            key={subject.id}
            code={subject.code}
            title={subject.title}
            favorite={subject.favorite}
            notes={subject.notes}
            favorites={subject.favorites}
          />
        ))}
      </div>
      <PaginationCarousel
        className='mx-auto'
        pages={subjectList.length / 12}
        page={page}
        setPage={setPage}
      />
    </>
  );
}

export { SubjectDisplay };
