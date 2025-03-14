'use client';

import {
  deleteComment,
  getComments,
  type noteComment,
} from '@/lib/firebase/database/comments';
import { useUser } from '@/lib/providers/UserContext';
import { TrashIcon } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';

type CommentsProps = {
  id: string;
};

function Comments({ id }: CommentsProps) {
  const [comments, setComments] = useState<noteComment[] | null>(null);
  const user = useUser();

  // Fetch comments
  useEffect(() => {
    (async () => {
      setComments(await getComments(id));
    })();
  }, [id]);

  return (
    <div className='flex flex-col gap-3'>
      {comments?.toString().toString() ?? 'd'}
      {comments?.map((comment) => (
        <Card
          key={comment.username + comment.comment}
          className='flex w-fit min-w-72 max-w-prose justify-between p-3'
        >
          <div>
            <h2>{comment.username}</h2>
            <p>{comment.comment}</p>
          </div>
          {user?.uid === comment.uid && (
            <Button
              variant='ghost'
              size='icon'
              onClick={() => deleteComment(comment.id)}
            >
              <TrashIcon className='text-destructive' />
            </Button>
          )}
        </Card>
      ))}
    </div>
  );
}

export { Comments };
