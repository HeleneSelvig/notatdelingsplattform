import { SubjectCard } from '@/components/fagoversikt/SubjectCard';
import { subjects } from '@/mock-data/subjects';

export default function SubjectPage() {
  return (
    <>
      <h1 className='text-center'>Fagoversikt</h1>
      <div className='mx-auto mt-5 grid w-3/4 grid-cols-3 justify-between gap-3'>
        {subjects.map((subject) => (
          <SubjectCard
            key={subject.id}
            code={subject.code}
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
