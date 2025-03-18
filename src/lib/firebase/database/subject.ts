import {
  collection,
  doc,
  getDoc,
  getDocs,
  query,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import { db } from '.';
import type { Subject } from './subjects';
import type { User } from './user';

async function favoriteSubject(subjectCode: string, uid: string) {
  const userRef = doc(db, 'users', uid);
  const userData = (await getDoc(userRef)).data() as User;
  const favoriteSubjects = userData.favoriteSubjects;
  const setFavorite = !favoriteSubjects.includes(subjectCode);
  if (setFavorite) {
    favoriteSubjects.push(subjectCode);
  } else {
    favoriteSubjects.splice(favoriteSubjects.indexOf(subjectCode), 1);
  }

  const subject = await getDocs(
    query(collection(db, 'subjects'), where('code', '==', subjectCode)),
  );
  const subjectData = subject.docs[0].data() as Subject;

  const batch = writeBatch(db);
  batch.update(subject.docs[0].ref, {
    favorites: setFavorite
      ? subjectData.favorites + 1
      : subjectData.favorites - 1,
  });
  batch.update(userRef, { favoriteSubjects: favoriteSubjects });

  await batch.commit();
}

export { favoriteSubject };
