('use client');

import { ChangePassword } from '@/components/konto/ChangePassword';
import { DeleteUser } from '@/components/konto/DeleteUser';
import { Card } from '@/components/ui/Card';
import { Separator } from '@/components/ui/Separator';
import { useUser } from '@/lib/providers/UserContext';
import { redirect } from 'next/navigation';

export default function AccountPage() {
  const user = useUser();
  if (!user) return redirect('/login');

  return (
    <div className='mx-auto flex max-w-prose flex-col gap-3'>
      <h1 className='mb-8 text-center'>Din konto</h1>
      <h2>Kontoinformasjon:</h2>

      <div className='mt-2 grid grid-cols-2 justify-center gap-2 text-lg'>
        <span className='text-right'>Email:</span>
        <span>{user ? user.email : '[Email]'}</span>
      </div>

      <Separator className='my-8' />
      <h2>Kontoinnstillinger:</h2>

      <Card className='mx-auto mt-2 w-3/5 p-3'>
        <ChangePassword />
      </Card>

      <div className='flex w-full items-center justify-center'>
        <div className='w-3/5'>
          <DeleteUser />
        </div>
      </div>
    </div>
  );
}
