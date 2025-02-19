import { Button } from '@/components/ui/Button';
import { Link } from '@/components/ui/Link';

function Footer() {
  return (
    <footer className='~xs/md:~px-4/8 ~xs/md:~py-1/3 mx-auto flex w-full max-w-screen-2xl items-center justify-center border-t bg-primary'>
      <div className='flex w-full max-w-screen-2x1 flex-row items-center justify-between pl-[10%]'>
        <div className='flex items-center'>
          <Link
            variant='default'
            className='underline'
            href='https://www.ntnu.no/studier/emner#semester=2024&gjovik=false&trondheim=false&alesund=false&faculty=-1&institute=-1&multimedia=false&english=false&phd=false&continuingEducation=false&open=false&courseAutumn=false&courseSpring=false&courseSummer=false&pageNo=1&season=spring&sortOrder=ascTitle'
          >
            Fagoversikt NTNU
          </Link>
        </div>
        <span className='flex items-center text-primary-foreground'>
          Kontakt oss her: &nbsp;
          <Link
            href='mailto:eksempel@epost.no'
            variant='default'
            className='text-primary-foreground underline'
          >
            eksempel@epost.no
          </Link>
        </span>
        <div className='flex items-center'>
          <Link href='/' variant='secondary' size='default'>
            Legg til notat
          </Link>
        </div>
      </div>
    </footer>
  );
}

export { Footer };
