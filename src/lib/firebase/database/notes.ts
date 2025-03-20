import { db } from '@/lib/firebase/database';
import type { Note, dbNote } from '@/lib/firebase/database/note';
import { collection, getDocs, query, where } from 'firebase/firestore';

type Notes = (Omit<Note, 'ratings'> & {
  id: string;
})[];

type getNotesProps = {
  subjectCode: string;
};

async function getNotes({ subjectCode }: getNotesProps) {
  const noteList = [] as Notes;
  const notes = await getDocs(
    query(collection(db, 'notes'), where('subjectCode', '==', subjectCode)),
  );
  for (const note of notes.docs) {
    const data = note.data() as dbNote;
    const id = note.id;
    noteList.push({
      id: id,
      title: data.title,
      uid: data.uid,
      content: data.content,
      subjectCode: data.subjectCode,
      favorites: data.favorites,
      rating: data.rating,
      timestamp: data.timestamp.toDate(),
      tag: data.tag,
    });
  }
  return noteList;
}

export { type Notes, getNotes };
