import { UserProvider } from '@/components/providers/UserContext';
import '@/lib/styles/globals.css';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='no'>
      <body className='bg-background text-foreground antialiased'>
        <UserProvider>
          {children}
        </UserProvider>
      </body>
    </html>
  );
}
