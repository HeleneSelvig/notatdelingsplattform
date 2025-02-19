'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import { onAuthStateChanged, auth } from '@/lib/firebase/auth';

const UserContext = createContext<User | null>(null);

import type { ReactNode } from 'react';
import type { User } from 'firebase/auth';

export const UserProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      return setUser(currentUser);
    });

    // Cleanup subscription on unmount
    return () => unsubscribe();
  }, []);

  return <UserContext.Provider value={user}>{children}</UserContext.Provider>;
};

export const useUser = () => useContext(UserContext);
