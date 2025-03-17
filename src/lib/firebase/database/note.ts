import { db } from '@/lib/firebase/database';
import type { Subject } from '@/lib/firebase/database/subjects';
import {
  Timestamp,
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  query,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import type { User } from './user';

type Note = {
  title: string;
  content: string;
  uid: string;
  subjectCode: string;
  favorites: number;
  timestamp: Date;
  tag: string;
};

type dbNote = {
  title: string;
  content: string;
  uid: string;
  subjectCode: string;
  favorites: number;
  timestamp: Timestamp;
  tag: string;
};

async function getNote({ id }: { id: string }) {
  const note = await getDoc(doc(db, 'notes', id));
  const data = note.data() as dbNote;
  return {
    title: data.title,
    content: data.content,
    uid: data.uid,
    subjectCode: data.subjectCode,
    favorites: data.favorites,
    timestamp: data.timestamp.toDate(),
    tag: data.tag
  } as Note;
}

type SetNoteProps = Omit<Note, 'favorites' | 'uid'> & {
  id: string;
};

async function setNote({
  id,
  title,
  content,
  subjectCode,
  timestamp,
  tag,
}: SetNoteProps) {
  const noteRef = doc(db, 'notes', id);
  const prevNoteData = (await getDoc(noteRef)).data() as Note;
  const batch = writeBatch(db);

  batch.set(noteRef, {
    title: title,
    content: content,
    uid: prevNoteData.uid,
    subjectCode: subjectCode,
    favorites: prevNoteData.favorites,
    timestamp: Timestamp.fromDate(timestamp),
    tag: tag,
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
  uid: string;
};

async function createNote({ uid, subjectCode }: createNoteProps) {
  const docRef = await addDoc(collection(db, 'notes'), {
    title: '',
    content: '',
    uid: uid,
    subjectCode: subjectCode,
    favorites: 0,
    timestamp: Timestamp.fromDate(new Date()),
    tag: '', 
  } as dbNote);
  // Increment amount of notes in subject
  const subject = await getDocs(
    query(collection(db, 'subjects'), where('code', '==', subjectCode)),
  );
  if (!subject.empty) {
    const data = subject.docs[0].data() as Subject;
    await updateDoc(subject.docs[0].ref, { notes: data.notes + 1 });
  }
  return docRef.id;
}

type deleteNoteProps = {
  id: string;
};

async function deleteNote({ id }: deleteNoteProps) {
  const noteRef = doc(db, 'notes', id);
  const noteData = (await getDoc(noteRef)).data() as dbNote;
  const batch = writeBatch(db);

  const subject = await getDocs(
    query(
      collection(db, 'subjects'),
      where('code', '==', noteData.subjectCode),
    ),
  );
  const subjectData = subject.docs[0].data() as Subject;
  batch.update(subject.docs[0].ref, { notes: subjectData.notes - 1 });
  batch.delete(doc(db, 'notes', id));

  await batch.commit();
}

type favoriteNoteProps = {
  id: string;
  uid: string;
};

async function favoriteNote({ id, uid }: favoriteNoteProps) {
  const userRef = doc(db, 'users', uid);
  const userData = (await getDoc(userRef)).data() as User;
  const favoriteNotes = userData.favoriteNotes;
  const setFavorite = !favoriteNotes.includes(id);
  if (setFavorite) {
    favoriteNotes.push(id);
  } else {
    favoriteNotes.splice(favoriteNotes.indexOf(id), 1);
  }

  const noteRef = doc(db, 'notes', id);
  const noteData = (await getDoc(noteRef)).data() as Note;
  await updateDoc(noteRef, {
    favorites: setFavorite ? noteData.favorites + 1 : noteData.favorites - 1,
  });

  await updateDoc(userRef, { favoriteNotes: favoriteNotes });
}

export {
  type Note,
  type dbNote,
  getNote,
  setNote,
  createNote,
  deleteNote,
  favoriteNote,
};
