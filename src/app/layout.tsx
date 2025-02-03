import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { Main } from '@/components/layout/Main';
import '@/lib/styles/globals.css';

export default function HomeLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='en'>
      <body className='bg-background text-foreground antialiased'>
        <Header />
        <Main>{children}</Main>
        <Footer />
      </body>
    </html>
  );
}
