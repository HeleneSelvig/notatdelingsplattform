import { db } from '@/lib/firebase/database';
import {
  collection,
  getDocs,
  query,
  where,
} from 'firebase/firestore';
import { type Note, type dbNote } from '@/lib/firebase/database/note';

type Notes = (Note & {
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
      subjectCode: data.subjectCode,
      content: data.content,
      timestamp: data.timestamp.toDate(),
    });
  }
  return noteList;
}

export { type Notes, getNotes };
