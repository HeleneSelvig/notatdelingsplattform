import { DisplayNote } from '@/components/notat/DisplayNote';

type NotePageProps = {
  params: Promise<{ id: string }>;
};

export default async function NotePage({ params }: NotePageProps) {
  const { id } = await params;
  return <DisplayNote id={id} />;
}
