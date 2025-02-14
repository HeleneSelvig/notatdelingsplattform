import { Button } from '@/components/ui/Button';
import { Link } from '@/components/ui/Link';
import { Menu } from 'lucide-react';

function Header() {
  return (
    <header variant='secondary' className='~xs/md:~pl-2/8 ~xs/md:~pr-1/8 ~xs/md:~py-1/3 sticky top-0 mx-auto flex w-full max-w-screen-2xl items-center justify-center border-b bg-primary mb-10'>
      <div className='pl-[10%] flex flex-row w-full max-w-screen-2x1 items-center justify-around'>
        <span className='text-primary-foreground font-arial text-4xl h-20 flex justify-center items-center flex-grow'>Kunnskapsknuten</span>
        <div className='flex items-center ml-auto h-20'>
            <Link href='/' variant='secondary' size='default'>Innlogging</Link>
        </div>
      </div>
    </header>
  );
}

export { Header };
