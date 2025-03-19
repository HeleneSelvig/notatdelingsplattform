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

type subjectComment = {
  id: string;
  subject: string;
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

type dbSubjectComment = {
  subject: string;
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

async function getSubjectComments(id: string) {
  const commentList = [] as subjectComment[];
  const comments = await getDocs(
    query(collection(db, 'subjectComments'), where('subject', '==', id)),
  );
  for (const comment of comments.docs) {
    const data = comment.data() as dbSubjectComment;
    commentList.push({
      id: comment.id,
      subject: data.subject,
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

async function deleteSubjectComment(id: string) {
  await deleteDoc(doc(db, 'subjectComments', id));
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

async function createSubjectComment(
  username: string,
  comment: string,
  subject: string,
  uid: string,
) {
  await addDoc(collection(db, 'subjectComments'), {
    subject,
    username,
    comment,
    uid,
  });
}

export {
  type noteComment,
  type subjectComment,
  getComments,
  getSubjectComments,
  deleteComment,
  deleteSubjectComment,
  createComment,
  createSubjectComment,
};
