import { Link } from '@/components/ui/Link';

export default function HomePage() {
  return (
    <>
      <h1 className='text-center mb-20'>Velkommen til Notify (TBD)</h1>
      <h2>Om Notify:</h2>
      <p>Dette er en notatdelingsplattform for emner ved NTNU. Her finner du notater fra andre studenter som enten har tatt 
        eller har faget nå. Du kan selv bidra til å øke mengden notater til et emne ved å opprette egne notater. Du kan også bidra til 
        å forbedre notater som allerede ligger inne på et fag ved å kommentere eller vurdere notatene. 
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer sit amet malesuada mi, quis pharetra nisi. Sed mauris tellus, porta sit amet nibh eget, euismod rutrum velit. Ut efficitur in magna tempus mattis. Fusce nisi lectus, faucibus ac consequat at, cursus eu mauris. Donec magna eros, dignissim sit amet erat in, rhoncus eleifend magna. Nam mattis massa vel urna ultrices varius. Quisque leo dui, finibus sit amet mi quis, vehicula placerat lorem. Sed ut mauris ac risus aliquet consequat. Aenean ac magna feugiat, venenatis lacus ac, vestibulum libero. Mauris pretium sit amet lectus in consectetur. Mauris vestibulum condimentum odio, nec sollicitudin lectus varius vel. Proin rutrum molestie efficitur. Donec vel nisi ut erat fringilla dignissim sed eget purus. Donec metus metus, dictum id nibh vel, consequat consequat sem. Integer laoreet sem semper purus malesuada, sodales vestibulum dui dignissim. Cras finibus tincidunt tempor.
      </p>

      <h2 className='mt-20'>Fagoversikt:</h2>
      <p>Her finner du en oversikt over fagene det er opprettet notater på. Dersom det er et fag du ser etter, som ikke er i oversikten, 
        ta gjerne kontakt med oss så vi får lagt det til. 
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer sit amet malesuada mi, quis pharetra nisi. Sed mauris tellus, porta sit amet nibh eget, euismod rutrum velit. Ut efficitur in magna tempus mattis. Fusce nisi lectus, faucibus ac consequat at, cursus eu mauris. Donec magna eros, dignissim sit amet erat in, rhoncus eleifend magna. Nam mattis massa vel urna ultrices varius. Quisque leo dui, finibus sit amet mi quis, vehicula placerat lorem. Sed ut mauris ac risus aliquet consequat. Aenean ac magna feugiat, venenatis lacus ac, vestibulum libero. Mauris pretium sit amet lectus in consectetur. Mauris vestibulum condimentum odio, nec sollicitudin lectus varius vel. Proin rutrum molestie efficitur. Donec vel nisi ut erat fringilla dignissim sed eget purus. Donec metus metus, dictum id nibh vel, consequat consequat sem. Integer laoreet sem semper purus malesuada, sodales vestibulum dui dignissim. Cras finibus tincidunt tempor. 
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
    </>
  );
}
