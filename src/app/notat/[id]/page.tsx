import { Input } from '@/components/ui/Input';
import { Label } from '@/components/ui/Label';
import { Textarea } from '@/components/ui/Textarea';

type NotePageProps = {
  params: Promise<{ id: string }>;
};

export default async function NotePage({ params }: NotePageProps) {
  const { id } = await params;
  return (
    <div className='flex gap-5'>
      <div className='flex w-4/5 flex-col gap-3'>
        <div className='flex items-center gap-3'>
          <Label htmlFor='title'>Tittel:</Label>
          <Input id='title' className='w-1/3' />
        </div>
        <Textarea
          placeholder='Skriv notatet ditt her ...'
          rows={20}
          className='resize-none py-2'
        />
      </div>
      <div className='flex flex-col gap-3'>
        <span>Redigerer notat {id}</span>
      </div>
    </div>
  );
}
