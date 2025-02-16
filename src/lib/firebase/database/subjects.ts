import { db } from '@/lib/firebase/database';
import {
  collection,
  getDocs,
} from 'firebase/firestore';

type Subject = {
  code: string;
  title: string;
  notes: number;
  favorites: number;
};

async function getSubjects() {
  const subjectList = [] as Subject[];
  const subjects = await getDocs(collection(db, 'subjects'));
  for (const subject of subjects.docs) {
    subjectList.push(subject.data() as Subject);
  }
  return subjectList;
}

export { type Subject, getSubjects };
