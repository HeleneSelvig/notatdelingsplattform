import { SubjectCard } from '@/components/fagoversikt/SubjectCard';
import { subjects } from '@/mock-data/subjects';

export default function SubjectPage() {
  return (
    <>
      <h1 className='text-center'>Fagoversikt</h1>
      <div className='mx-auto mt-5 grid max-w-prose grid-cols-2 gap-5'>
        {subjects.map((subject) => (
          <SubjectCard
            key={subject.id}
            title={subject.title}
            favourite={subject.favourite}
            notes={subject.notes}
            favourites={subject.favourites}
          />
        ))}
      </div>
    </>
  );
}
