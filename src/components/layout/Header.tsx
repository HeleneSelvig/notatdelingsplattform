import { Button } from '@/components/ui/Button';
import { Link } from '@/components/ui/Link';
import { Menu } from 'lucide-react';

function Header() {
  return (
    <header
      variant='secondary'
      className='~xs/md:~pl-2/8 ~xs/md:~pr-1/8 ~xs/md:~py-1/3 sticky top-0 mx-auto mb-10 flex w-full max-w-screen-2xl items-center justify-center border-b bg-primary'
    >
      <div className='flex w-full max-w-screen-2x1 flex-row items-center justify-around pl-[10%]'>
        <span className='flex h-20 flex-grow items-center justify-center font-arial text-4xl text-primary-foreground'>
          Kunnskapsknuten
        </span>
        <div className='ml-auto flex h-20 items-center'>
          <Link href='/' variant='secondary' size='default'>
            Innlogging
          </Link>
        </div>
      </div>
    </header>
  );
}

export { Header };
