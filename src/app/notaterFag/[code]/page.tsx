import { NotesOverview } from '@/components/notaterFag/NotesOverview';

type SubjectPageProps = {
  params: Promise<{ code: string }>;
};

export default async function SubjectPage({ params }: SubjectPageProps) {
  const { code } = await params;
  return (
    <>
      <h1 className='text-center'>Notater {code}</h1>
      <NotesOverview code={code} />
    </>
  );
}
