import { Button } from '@/components/ui/Button';
import { Link } from '@/components/ui/Link';

function Header() {
  return (
    <header className='~xs/md:~pl-2/8 ~xs/md:~pr-1/8 ~xs/md:~py-1/3 sticky top-0 mx-auto flex w-full max-w-screen-2xl items-center justify-center border-b bg-green-600'>
      <div className='pl-[10%] flex flex-row w-full max-w-screen-2x1 items-center justify-around'>
        <div className='flex justify-center flex-grow'>
          <h1 className='text-yellow-200'>Notify (TBD)</h1>
        </div>

        <div className='flex items-center ml-auto'>
          <div className=''>
            <Link href='/' variant='default' size='default'>Innlogging</Link>
          </div>
          <div className='ml-auto flex items-center pl-[5px]'>
            <Button>
              Hamburgermeny placeholder
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}

export { Header };
