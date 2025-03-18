'use client';

import { auth, onAuthStateChanged } from '@/lib/firebase/auth';
import { db } from '@/lib/firebase/database';
import { doc, getDoc } from 'firebase/firestore';
import { createContext, useContext, useEffect, useState } from 'react';
import type { ReactNode } from 'react';

type AppUser = {
  uid: string;
  email: string | null;
  favoriteNotes: string[];
  favoriteSubjects: string[];
  role: string; // 'admin' or 'user'
};

const UserContext = createContext<AppUser | null>(null);

export const UserProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<AppUser | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser) {
        // Gets Firestore user data
        const userDoc = await getDoc(doc(db, 'users', currentUser.uid));
        const userData = userDoc.data();

        if (userData) {
          setUser({
            uid: currentUser.uid,
            email: currentUser.email,
            favoriteNotes: userData.favoriteNotes || [],
            favoriteSubjects: userData.favoriteSubjects || [],
            role: userData.role || 'user', // default role if missing
          });
        }
      } else {
        setUser(null);
      }
    });

    return () => unsubscribe();
  }, []);

  return <UserContext.Provider value={user}>{children}</UserContext.Provider>;
};

export const useUser = () => useContext(UserContext);
