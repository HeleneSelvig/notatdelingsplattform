import { Link } from '@/components/ui/Link';

export default function HomePage() {
  return (
    <>
      <h1>Hjemmeside</h1>
      <p>
        Lag nye sider ved å legge en fil med navn page.tsx i en undermappe av
        app. src/app/page.tsx er hjemmesiden, som vil vises som localhost:3000 i
        søkefeltet. src/app/viktige-greier/page.tsx vil være en ny side som
        vises som{' '}
        <Link href='/viktige-greier'>localhost:3000/viktige-greier</Link> i
        søkefeltet.
      </p>
    </>
  );
}
