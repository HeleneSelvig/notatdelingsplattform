import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  query,
  where,
} from 'firebase/firestore';
import { db } from '.';

type noteComment = {
  id: string;
  note: string;
  username: string;
  comment: string;
  uid: string;
};

type dbNoteComment = {
  note: string;
  username: string;
  comment: string;
  uid: string;
};

async function getComments(id: string) {
  const commentList = [] as noteComment[];
  const comments = await getDocs(
    query(collection(db, 'comments'), where('note', '==', id)),
  );
  for (const comment of comments.docs) {
    const data = comment.data() as dbNoteComment;
    commentList.push({
      id: comment.id,
      note: data.note,
      username: data.username,
      comment: data.comment,
      uid: data.uid,
    });
  }
  return commentList;
}

async function deleteComment(id: string) {
  await deleteDoc(doc(db, 'comments', id));
}

async function createComment(
  username: string,
  comment: string,
  note: string,
  uid: string,
) {
  await addDoc(collection(db, 'comments'), {
    note,
    username,
    comment,
    uid,
  });
}

export { type noteComment, getComments, deleteComment, createComment };
