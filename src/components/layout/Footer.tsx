import { Button } from '@/components/ui/Button';
import { Link } from '@/components/ui/Link';

function Footer() {
  return (
    <footer className='~xs/md:~px-4/8 ~xs/md:~py-1/3 mx-auto flex w-full max-w-screen-2xl items-center justify-center border-t bg-primary'>
      <div className="pl-[10%] flex flex-row w-full max-w-screen-2x1 items-center justify-between">
        <div className='flex items-center'>
          <a href='https://www.ntnu.no/studier/emner#semester=2024&gjovik=false&trondheim=false&alesund=false&faculty=-1&institute=-1&multimedia=false&english=false&phd=false&continuingEducation=false&open=false&courseAutumn=false&courseSpring=false&courseSummer=false&pageNo=1&season=spring&sortOrder=ascTitle'
          className= "block underline text-white">Fagoversikt NTNU</a>
        </div>
        <div className='flex items-center'>
          <span className='text-white'>Kontakt oss her: <a href="mailto:eksempel@epost.no" className='underline font-semibold text-white'>eksempel@epost.no</a></span>
        </div>
        <div className='flex items-center'>
         <Link href='/' variant='default' size='default' className='bg-secondary text-black hover:bg-slate-300'>
         Legg til notat
         </Link>   
        </div>
      
      </div>

    </footer>
  );
}

export { Footer };
