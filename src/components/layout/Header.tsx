'use client';

import { Link } from '@/components/ui/Link';
import { useUser } from '@/lib/providers/UserContext';
import { logout } from '@/lib/firebase/auth';

function Header() {
  const user = useUser();

  const handleLogout = async () => {
    await logout();
  };

  return (
    <header className='sticky top-0 z-10 mx-auto flex w-full max-w-screen-2xl flex-col bg-background px-8 pt-3 pb-0'>
      <div className='flex w-full max-w-screen-2xl flex-row items-center justify-between pr-[10%] pl-[10%]'>
        <Link
          href='/'
          variant='none'
          className='px-4 py-2 font-bold text-4xl tracking-wide'
        >
          Notatbanken
        </Link>

        <div className='flex items-center gap-4'>
          <nav className='flex gap-2'>
            <Link
              href='/'
              variant='nav'
              className='rounded-md px-4 py-2 transition-all duration-200 hover:bg-primary hover:text-white'
            >
              Fagoversikt
            </Link>
            <Link
              href='/grupper'
              variant='nav'
              className='rounded-md px-4 py-2 transition-all duration-200 hover:bg-primary hover:text-white'
            >
              Grupper
            </Link>
            <Link
              href='/konto'
              variant='nav'
              className='rounded-md px-4 py-2 transition-all duration-200 hover:bg-primary hover:text-white'
            >
              Min side
            </Link>
          </nav>

          {user ? (
            <button
              type='button'
              onClick={handleLogout}
              className='ml-auto flex items-center rounded bg-secondary px-4 py-2 text-white'
            >
              Logg ut
            </button>
          ) : (
            <Link
              href='/login'
              variant='secondary'
              size='default'
              className='ml-auto flex items-center rounded-md bg-secondary px-4 py-2 text-white'
            >
              Innlogging
            </Link>
          )}
        </div>
      </div>

      <div className='mx-auto mt-3 w-[80%] border-primary border-t-[2px]' />
    </header>
  );
}

export { Header };
