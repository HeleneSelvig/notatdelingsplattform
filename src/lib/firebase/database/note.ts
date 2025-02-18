import { db } from '@/lib/firebase/database';
import { Timestamp, doc, getDoc, setDoc } from 'firebase/firestore';

type Note = {
  title: string;
  content: string;
  subjectCode: string;
  timestamp: Date;
};

type dbNote = {
  title: string;
  content: string;
  subjectCode: string;
  timestamp: Timestamp;
};

async function getNote({ id }: { id: string }) {
  const note = await getDoc(doc(db, 'notes', id));
  const data = note.data() as dbNote;
  return {
    title: data.title,
    content: data.content,
    subjectCode: data.subjectCode,
    timestamp: data.timestamp.toDate(),
  } as Note;
}

type SetNoteProps = {
  id: string;
  title: string;
  content: string;
  subjectCode: string;
  timestamp: Date;
};

async function setNote({
  id,
  title,
  content,
  subjectCode,
  timestamp,
}: SetNoteProps) {
  setDoc(doc(db, 'notes', id), {
    title: title,
    content: content,
    subjectCode: subjectCode,
    timestamp: Timestamp.fromDate(timestamp),
  });
}

export { type Note, getNote, setNote };
