'use client';

import { useEffect, useState } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import type { User } from 'firebase/auth';
import { auth } from '@/lib/firebase'; // Adjust the import path as needed
import { Link } from '@/components/ui/Link';

export default function HomePage() {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      return setUser(currentUser);
    });

    // Cleanup subscription on unmount
    return () => unsubscribe();
  }, []);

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
      <p>{user ? `Logged in as: ${user.email}` : 'Not logged in'}</p>
    </>
  );
}
