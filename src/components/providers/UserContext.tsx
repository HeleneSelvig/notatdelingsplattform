'use client';

import { auth, onAuthStateChanged } from '@/lib/firebase/auth';
import { createContext, useContext, useEffect, useState } from 'react';

const UserContext = createContext<User | null>(null);

import type { User } from 'firebase/auth';
import type { ReactNode } from 'react';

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
