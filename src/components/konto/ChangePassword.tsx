'use client';

import { useState } from 'react';
import { getAuth, updatePassword, deleteUser } from 'firebase/auth';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Label } from '@/components/ui/Label';
import { getFirestore, doc, deleteDoc } from 'firebase/firestore';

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


  /*async function handleDeleteAccount() {
    const auth = getAuth();
    const db = getFirestore();
    const user = auth.currentUser;

    if (!user) {
      alert('Ingen bruker er logget inn.');
      return;
    }

    const confirmDelete = confirm('Er du sikker på at du vil slette kontoen din? Dette kan ikke angres.');
    if (!confirmDelete) return;

    try {
      // Slett brukerdata fra Firestore
      const userRef = doc(db, 'users', user.uid);
      await deleteDoc(userRef);

      // Slett bruker fra Firebase Authentication
      await deleteUser(user);

      alert('Kontoen din er slettet.');
    } catch (error) {
      console.error('Feil ved sletting av konto:', error);
      alert('Kunne ikke slette konto. Logg inn igjen og prøv på nytt.');
    }
  }
  */


  return (
    <div>
      <form onSubmit={handleChangePassword} className="grid grid-cols-2 items-center gap-2 text-right">
        <Label htmlFor="current">Passord:</Label>
        <Input id="current" type="password" value={currentPassword} onChange={(e) => setCurrentPassword(e.target.value)} />
        <Label htmlFor="new">Nytt passord:</Label>
        <Input id="new" type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} />
        <Label htmlFor="repeat">Gjenta passord:</Label>
        <Input id="repeat" type="password" value={repeatPassword} onChange={(e) => setRepeatPassword(e.target.value)} />
        <Button type="submit" variant="destructive" className="col-span-2">
          Endre passord
        </Button>
      </form>
    </div>
  );
}

export { ChangePassword };