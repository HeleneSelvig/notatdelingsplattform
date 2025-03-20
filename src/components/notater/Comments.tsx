'use client';

import {
  createSubjectComment,
  deleteSubjectComment,
  getSubjectComments,
  type subjectComment,
} from '@/lib/firebase/database/comments';
import { type User, getUserData } from '@/lib/firebase/database/user';
import { useUser } from '@/lib/providers/UserContext';
import { TrashIcon } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { Separator } from '../ui/Separator';
import { Textarea } from '../ui/Textarea';

type SubjectCommentsProps = {
  subjectCode: string;
};

function SubjectComments({ subjectCode }: SubjectCommentsProps) {
  const [comments, setComments] = useState<subjectComment[] | null>(null);
  const [isWriting, setIsWriting] = useState(false);
  const [writtenComment, setWrittenComment] = useState('');
  const user = useUser();
  const [userData, setUserData] = useState<User | null>(null);

  useEffect(() => {
    (async () => {
      user && setUserData(await getUserData({ uid: user.uid }));
    })();
  }, [user]);

  // Fetch comments
  useEffect(() => {
    (async () => {
      setComments(await getSubjectComments(subjectCode));
    })();
  }, [subjectCode, isWriting]);

  return (
    <div className='flex w-full justify-between gap-5'>
      <div className='flex w-full flex-col gap-3'>
        {isWriting && (
          <>
            <div className='flex w-2/3 gap-3'>
              <Textarea
                className='h-24 resize-none'
                value={writtenComment}
                onChange={(event) => {
                  setWrittenComment(event.target.value);
                }}
              />
              <div className='flex h-full flex-col justify-between'>
                <Button
                  onClick={async () => {
                    user &&
                      (await createSubjectComment(
                        userData?.username ?? 'anonymous',
                        writtenComment,
                        subjectCode,
                        user.uid,
                      ));
                    setIsWriting(false);
                    setWrittenComment('');
                  }}
                >
                  Kommenter
                </Button>
                <Button
                  variant='outline'
                  onClick={() => {
                    setIsWriting(false);
                    setWrittenComment('');
                  }}
                >
                  Angre
                </Button>
              </div>
            </div>
            <Separator className='my-3 w-3/4' />
          </>
        )}
        {comments?.map((comment) => (
          <Card
            key={comment.username + comment.comment}
            className='flex w-fit min-w-72 max-w-prose justify-between gap-3 p-3'
          >
            <div>
              <span className='text-lg'>{comment.username}</span>
              <Separator className='my-1 w-3/4' />
              <p>{comment.comment}</p>
            </div>
            {user &&
              userData &&
              (user.uid === comment.uid || userData.role === 'admin') && (
                <Button
                  variant='ghost'
                  size='icon'
                  onClick={() => deleteSubjectComment(comment.id)}
                >
                  <TrashIcon className='text-destructive' />
                </Button>
              )}
          </Card>
        ))}
      </div>
      {user && (
        <Button onClick={() => setIsWriting(true)}>Opprett kommentar</Button>
      )}
    </div>
  );
}

export { SubjectComments };
