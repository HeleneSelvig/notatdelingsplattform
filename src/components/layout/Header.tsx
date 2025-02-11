import { Button } from '@/components/ui/Button';
import { Link } from '@/components/ui/Link';
import { Menu } from 'lucide-react';

function Header() {
  return (
    <header className='~xs/md:~pl-2/8 ~xs/md:~pr-1/8 ~xs/md:~py-1/3 sticky top-0 mx-auto flex w-full max-w-screen-2xl items-center justify-center border-b bg-primary mb-10'>
      <div className='pl-[10%] flex flex-row w-full max-w-screen-2x1 items-center justify-around'>
        <div className='flex justify-center items-center flex-grow h-20'>
          <h1 className='text-primary-foreground'>Notatbanken</h1>
        </div>
        <div className='flex items-center ml-auto h-20'>
          <div className=''>
            <Link href='/' variant='default' size='default' className='bg-secondary text-black hover:bg-slate-300'>Innlogging</Link>
          </div>
          <div className='ml-auto flex items-center pl-[5px] h-20'>
            <Button className='bg-secondary text-black hover:bg-slate-300'>
              <Menu className=''/>
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}

export { Header };
