import { UserProvider } from '@/lib/providers/UserContext';
import { ThemeProvider } from 'next-themes';
import '@/lib/styles/globals.css';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='no' suppressHydrationWarning>
      <body className='bg-background text-foreground antialiased'>
        <ThemeProvider attribute='class'>
          <UserProvider>{children}</UserProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
