import { Link } from '@/components/ui/Link';
import { UnplugIcon } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <div className='flex h-screen w-screen flex-col items-center justify-center gap-3'>
      <UnplugIcon className='size-48 text-primary' />
      <h1 className='font-bold'>404 - Page Not Found</h1>
      <p>Kunne ikke finne siden du lette etter</p>
      <Link variant='default' size='default' href='/'>
        Tilbake til hjemmesiden
      </Link>
    </div>
  );
}
