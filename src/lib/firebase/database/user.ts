import { db } from '@/lib/firebase/database';
import { doc, getDoc } from 'firebase/firestore';

type User = {
  favoriteNotes: string[];
  favoriteSubjects: string[];
  username: string;
  role: string; // Can be changed to admin manually in Firebase
};

type getUserDataProps = {
  uid: string;
};

async function getUserData({ uid }: getUserDataProps) {
  return (await getDoc(doc(db, 'users', uid))).data() as User;
}

export { type User, getUserData };
