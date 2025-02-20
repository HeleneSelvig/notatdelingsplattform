import { db } from '@/lib/firebase/database';
import type { Subject } from '@/lib/firebase/database/subjects';
import {
  Timestamp,
  addDoc,
  collection,
  doc,
  getDoc,
  getDocs,
  query,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';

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
  const noteRef = doc(db, 'notes', id);
  const note = await getDoc(noteRef);
  const prevNoteData = note.data() as Note;
  const batch = writeBatch(db);

  batch.set(noteRef, {
    title: title,
    content: content,
    subjectCode: subjectCode,
    timestamp: Timestamp.fromDate(timestamp),
  } as dbNote);

  if (subjectCode !== prevNoteData.subjectCode) {
    // Increment amount of notes in new subject
    const subject = await getDocs(
      query(collection(db, 'subjects'), where('code', '==', subjectCode)),
    );
    if (!subject.empty) {
      const data = subject.docs[0].data() as Subject;
      batch.update(subject.docs[0].ref, { notes: data.notes + 1 });
    }
    // Decrement amount of notes in old subject
    const prevSubject = await getDocs(
      query(
        collection(db, 'subjects'),
        where('code', '==', prevNoteData.subjectCode),
      ),
    );
    if (!prevSubject.empty) {
      const data = prevSubject.docs[0].data() as Subject;
      batch.update(prevSubject.docs[0].ref, { notes: data.notes - 1 });
    }
  }

  await batch.commit();
}

type createNoteProps = {
  subjectCode: string;
};

async function createNote({ subjectCode }: createNoteProps) {
  const docRef = await addDoc(collection(db, 'notes'), {
    title: '',
    content: '',
    subjectCode: subjectCode,
    timestamp: Timestamp.fromDate(new Date()),
  } as dbNote);
  // Increment amount of notes in subject
  const subject = await getDocs(
    query(collection(db, 'subjects'), where('code', '==', subjectCode)),
  );
  if (!subject.empty) {
    const data = subject.docs[0].data() as Subject;
    updateDoc(subject.docs[0].ref, { notes: data.notes + 1 });
  }
  return docRef.id;
}

export { type Note, type dbNote, getNote, setNote, createNote };
