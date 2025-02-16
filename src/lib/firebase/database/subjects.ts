import { db } from '@/lib/firebase/database';
import {
  type DocumentReference,
  collection,
  getDocs,
} from 'firebase/firestore';

type Subject = {
  code: string;
  title: string;
  notes: number;
  favorites: number;
};

type dbSubject = {
  title: string;
  notes: DocumentReference[];
};

async function getSubjects() {
  const subjects = [] as Subject[];
  const docs = await getDocs(collection(db, 'subjects'));
  for (const doc of docs.docs) {
    const data = doc.data() as dbSubject;
    subjects.push({
      code: doc.id,
      title: data.title,
      notes: data.notes.length,
      favorites: 0,
    });
  }
  return subjects;
}

export { type Subject, getSubjects };
