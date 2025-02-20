import { Link } from '@/components/ui/Link';

function Header() {
  return (
    <header className='sticky top-0 mx-auto flex max-w-screen-2xl items-center justify-center border-b bg-primary px-8 py-3'>
      <div className='flex w-full max-w-screen-2x1 flex-row items-center justify-around pl-[10%]'>
        <Link href='/' variant='none' className='flex-[0_0_60%] pl-60 text-4xl'>
          Notatbanken
        </Link>
        <nav className='mr-5 flex flex-[0_0_30%]'>
          <Link
            href='/fagoversikt'
            variant='nav'
            className='pr-2 pl-2 hover:bg-accent'
          >
            Fagoversikt
          </Link>
          <Link
            href='/konto'
            variant='nav'
            className='pr-2 pl-2 hover:bg-accent'
          >
            Min side
          </Link>
          <Link
            href='/favoritter'
            variant='nav'
            className='pr-2 pl-2 hover:bg-accent'
          >
            Favoritter
          </Link>
        </nav>
        <Link
          href='/login'
          variant='secondary'
          size='default'
          className='ml-auto flex flex-[0_0_10%] items-center'
        >
          Innlogging
        </Link>
      </div>
    </header>
  );
}

export { Header };
