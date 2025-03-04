'use client';

import { useState } from 'react';
import { getAuth, updatePassword, deleteUser } from 'firebase/auth';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Label } from '@/components/ui/Label';
import { getFirestore, doc, deleteDoc } from 'firebase/firestore';

function DeleteUser() {
    
    async function handleDeleteAccount() {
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

    return (
        <div>
            <div className="mt-4">
                <Button onClick={handleDeleteAccount} variant="destructive" className="col-span-2 w-full">
                    Slett konto
                </Button>
            </div>
        </div>
    );
}

export { DeleteUser };