import { Button } from '@/components/ui/Button';
import { Link } from '@/components/ui/Link';

function Footer() {
  return (
    <footer className='~xs/md:~px-4/8 ~xs/md:~py-1/3 mx-auto flex w-full max-w-screen-2xl items-center justify-center border-t bg-green-600 '>
      <div className="pl-[10%] flex flex-row w-full max-w-screen-2x1 items-center justify-around">
        <div>
          <a href='https://www.ntnu.no/studier/emner#semester=2024&gjovik=false&trondheim=false&alesund=false&faculty=-1&institute=-1&multimedia=false&english=false&phd=false&continuingEducation=false&open=false&courseAutumn=false&courseSpring=false&courseSummer=false&pageNo=1&season=spring&sortOrder=ascTitle'
          className= "block underline text-blue-200">Fagoversikt NTNU</a>
          <span>Kontakt oss her:  
            <a href="mailto:eksempel@epost.no" className='underline font-semibold text-blue-200'>eksempel@epost.no</a></span>
        </div>
        <div className="ml-auto bg-yellow-500">
         <Link href='/' variant='default' size='default'>
         Legg til notat
         </Link>   
        </div>
      
      </div>

    </footer>
  );
}

export { Footer };
