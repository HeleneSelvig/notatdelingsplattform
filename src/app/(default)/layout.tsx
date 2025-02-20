import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { Main } from '@/components/layout/Main';
import { NuqsAdapter } from 'nuqs/adapters/next/app';

export default function HomeLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <NuqsAdapter>
      <Header />
      <Main>{children}</Main>
      <Footer />
    </NuqsAdapter>
  );
}
