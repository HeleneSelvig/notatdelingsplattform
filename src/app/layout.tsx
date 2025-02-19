import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { Main } from '@/components/layout/Main';
import { UserProvider } from '@/components/providers/UserContext';
import '@/lib/styles/globals.css';
import { NuqsAdapter } from 'nuqs/adapters/next/app';

export default function HomeLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='en'>
      <body className='bg-background text-foreground antialiased'>
        <UserProvider>
          <NuqsAdapter>
            <Header />
            <Main>{children}</Main>
            <Footer />
          </NuqsAdapter>
        </UserProvider>
      </body>
    </html>
  );
}
