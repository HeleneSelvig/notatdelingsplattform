import { db } from '@/lib/firebase/database';
import { doc, getDoc } from 'firebase/firestore';

type User = {
  favoriteNotes: string[];
  favoriteSubjects: string[];
};

type getUserDataProps = {
  uid: string;
};

async function getUserData({ uid }: getUserDataProps) {
  return (await getDoc(doc(db, 'users', uid))).data() as User;
}

export { type User, getUserData };
