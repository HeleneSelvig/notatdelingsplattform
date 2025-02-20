import { NoteOverview } from '@/components/notater/NoteOverview';

type SubjectPageProps = {
  params: Promise<{ subjectCode: string }>;
};

export default async function SubjectPage({ params }: SubjectPageProps) {
  const { subjectCode } = await params;
  return <NoteOverview subjectCode={subjectCode} />;
}
