import { db } from '@/lib/firebase/database';
import {
  type Timestamp,
  collection,
  getDocs,
  query,
  where,
} from 'firebase/firestore';

type Note = {
  id: string;
  subjectCode: string;
  title: string;
  content: string;
  timestamp: Date;
};

type dbNote = {
  subjectCode: string;
  title: string;
  content: string;
  timestamp: Timestamp;
};

type getNotesProps = {
  subjectCode: string;
};

async function getNotes({ subjectCode }: getNotesProps) {
  const noteList = [] as Note[];
  const notes = await getDocs(
    query(collection(db, 'notes'), where('subjectCode', '==', subjectCode)),
  );
  for (const note of notes.docs) {
    const data = note.data() as dbNote;
    const id = note.id;
    noteList.push({
      id: id,
      title: data.title,
      subjectCode: data.subjectCode,
      content: data.content,
      timestamp: data.timestamp.toDate(),
    });
  }
  return noteList;
}

export { type Note, getNotes };
