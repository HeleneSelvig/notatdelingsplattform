import { Button } from '@/components/ui/Button';
import { Link } from '@/components/ui/Link';

export default function temp() {
  return (
    <>
      <h1>Viktige greier</h1>
      <p>
        For å kjøre nettsiden må man ha lastet ned{' '}
        <Link href='https://nodejs.org/en' target='_blank'>
          Node.js
        </Link>
        . Før man kan kjøre nettsiden må man installere avhengighetetene ved å
        dra til rotmappen til prosjektet og skrive npm i. Skriv npm run dev for
        å kjøre nettsiden, kan man se nettsiden på{' '}
        <Link href='http://localhost:3000' target='_blank'>
          localhost:3000
        </Link>
        . For å slutte å kjøre nettsiden trykker man Ctrl + C (command + C) i
        samme terminal som man kjørte den. npm run dev kjører et skript definert
        i package.json, som kjører nettsiden i development environment, som er
        treg men oppdaterer seg mens du gjør endringer. For å kjøre i production
        environment, som er rask men må bygges på nytt etter hver endring, må
        man først kjøre npm run build, så npm run start. Man kan og bør også
        passe på formatteringen til koden ved å kjøre npm run lint.
      </p>

      <h2 className='mt-5'>Komponenter</h2>
      <p>
        Lag nye komponenter og legg dem under src/components/
        {'<Undermappe til siden du er på>'}/{'<Navn på komponenten>'}.
        Komponenter bør lages for ting som er en egen del av siden, f.eks. en
        tabell eller et søkefelt, eller ting som gjenbrukes flere ganger. Man
        kan hente nye komponenter, som f.eks.{' '}
        <Button className='h-fit p-1'>Knapper</Button> fra{' '}
        <Link href='https://ui.shadcn.com/docs/components' target='_blank'>
          shadcn/ui
        </Link>{' '}
        ved å følge Manual Installation eller lage de selv hvis du orker det.
        Komponenter som er hentet fra shadcn/ui, som Button, eller som brukes i
        flere sider, som Link, bør legges i src/components/ui.
      </p>

      <h2 className='mt-5'>Next.js</h2>
      <p>
        Kode som ligger i page.tsx brukes bare i siden den ligger i, (f.eks.
        hjemmesiden, som ikke vises her i viktige-greier selv om det er en
        undermappe), mens kode som ligger i layout.tsx vil brukes i samme side
        som den ligger i, og alle sider som ligger i undermapper (f.eks.
        layout.tsx fra hjemmesiden, som definerer header, main og footer, som
        man kan se både i hjemmesiden og her). Man kan lære mer om Next.js fra{' '}
        <Link href='https://nextjs.org/docs' target='_blank'>
          nettsiden deres
        </Link>{' '}
        (pass på at du ser på App router, ikke Pages router).
      </p>

      <h2 className='mt-5'>Tailwind</h2>
      <p>
        Gi elementer tailwind-klasser for å bestemme utseende deres ved å skrive
        className='{'<klassene du vil gi>'}' i startblokken til elementet.
        F.eks.{' '}
        {"<div className='space-y-5 px-3 text-destructive underline'</div>"} vil
        lage en seksjon med et bestemt mellomrom i y-retning mellom elementer,{' '}
        <span className='px-3'>padding i x-retning</span>,{' '}
        <span className='text-destructive'>farget tekst</span> og{' '}
        <span className='underline'>understrek</span>. Farger og størrelser man
        kan bruke er definert i tailwind.config.ts, og man kan også legge til
        flere hvis man vil det. Man kan lære mer om Tailwind CSS på{' '}
        <Link href='https://tailwindcss.com/docs' target='_blank'>
          nettsiden deres
        </Link>{' '}
        eller se liste over klasser man kan gi til elementer{' '}
        <Link href='https://tailwind.build/classes' target='_blank'>
          her
        </Link>
        . Det er også ofte ganske lett å søke opp hvilken tailwind-klasse som
        gir hvilken effekt, f.eks. 'tailwind center text horizontally' gir
        resultatet{' '}
        <Link href='https://tailwindcss.com/docs/text-align' target='_blank'>
          text-center
        </Link>
        .
      </p>

      <Link href='/' className='mt-5' variant='default' size='default'>
        Tilbake til hjemmesiden
      </Link>
    </>
  );
}
