import { Link } from '@/components/ui/Link';

export default function HomePage() {
  return (
    <>
      <h1 className='mb-20 text-center'>Velkommen til Kunnskapsbanken</h1>
      <h2>Om Kunnskapsbanken:</h2>
      <p>
        Dette er en notatdelingsplattform for emner ved NTNU. Her finner du
        notater fra andre studenter som enten har tatt eller har faget nå. Du
        kan selv bidra til å øke mengden notater til et emne ved å opprette egne
        notater. Du kan også bidra til å forbedre notater som allerede ligger
        inne på et fag ved å kommentere eller vurdere notatene.
      </p>
      <p>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
        tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim
        veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea
        commodo consequat. Duis aute irure dolor in reprehenderit in voluptate
        velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint
        occaecat cupidatat non proident, sunt in culpa qui officia deserunt
        mollit anim id est laborum.
      </p>

      <h2 className='mt-20'>Mine fag:</h2>
      <p>
        Her finner du en oversikt over fagene dine. Klikk på et fag for å se
        notater knyttet til faget.{' '}
      </p>
      <p>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
        tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim
        veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea
        commodo consequat. Duis aute irure dolor in reprehenderit in voluptate
        velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint
        occaecat cupidatat non proident, sunt in culpa qui officia deserunt
        mollit anim id est laborum.
      </p>
      <p>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
        tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim
        veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea
        commodo consequat. Duis aute irure dolor in reprehenderit in voluptate
        velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint
        occaecat cupidatat non proident, sunt in culpa qui officia deserunt
        mollit anim id est laborum.
      </p>

      <h2 className='mt-20'>How to</h2>
      <p>
        Lag nye sider ved å legge en fil med navn page.tsx i en undermappe av
        app. src/app/page.tsx er hjemmesiden, som vil vises som localhost:3000 i
        søkefeltet. src/app/viktige-greier/page.tsx vil være en ny side som
        vises som{' '}
        <Link href='/viktige-greier'>localhost:3000/viktige-greier</Link> i
        søkefeltet.
      </p>
      <p>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
        tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim
        veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea
        commodo consequat. Duis aute irure dolor in reprehenderit in voluptate
        velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint
        occaecat cupidatat non proident, sunt in culpa qui officia deserunt
        mollit anim id est laborum.
      </p>
    </>
  );
}
