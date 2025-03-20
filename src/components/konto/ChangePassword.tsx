'use client';

import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Label } from '@/components/ui/Label';
import { deleteUser, getAuth, updatePassword } from 'firebase/auth';
import { deleteDoc, doc, getFirestore } from 'firebase/firestore';
import { useState } from 'react';

function ChangePassword() {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [repeatPassword, setRepeatPassword] = useState('');
  const auth = getAuth();

  async function handleChangePassword(event: React.FormEvent) {
    event.preventDefault();
    const user = auth.currentUser;

    if (!user) {
      alert('Ingen bruker er logget inn.');
      return;
    }

    if (newPassword !== repeatPassword) {
      alert('Passordene stemmer ikke overens.');
      return;
    }

    try {
      await updatePassword(user, newPassword);
      alert('Passordet er endret!');
    } catch (error) {
      console.error('Feil ved endring av passord:', error);
      alert('Kunne ikke endre passord. Logg inn igjen og prøv på nytt.');
    }
  }

  return (
    <div>
      <form
        onSubmit={handleChangePassword}
        className='grid grid-cols-2 items-center gap-2 text-right'
      >
        <Label htmlFor='current'>Passord:</Label>
        <Input
          id='current'
          type='password'
          value={currentPassword}
          onChange={(e) => setCurrentPassword(e.target.value)}
        />
        <Label htmlFor='new'>Nytt passord:</Label>
        <Input
          id='new'
          type='password'
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
        />
        <Label htmlFor='repeat'>Gjenta passord:</Label>
        <Input
          id='repeat'
          type='password'
          value={repeatPassword}
          onChange={(e) => setRepeatPassword(e.target.value)}
        />
        <Button type='submit' variant='destructive' className='col-span-2'>
          Endre passord
        </Button>
      </form>
    </div>
  );
}

export { ChangePassword };
