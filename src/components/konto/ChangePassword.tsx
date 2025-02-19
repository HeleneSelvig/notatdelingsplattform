'use client';

import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Label } from '@/components/ui/Label';

function ChangePassword() {
  async function handleSubmit() {
    // change user password with firebase
  }

  return (
    <form
      onSubmit={handleSubmit}
      className='grid grid-cols-2 items-center gap-2 text-right'
    >
      <Label htmlFor='current'>Passord:</Label>
      <Input id='current' />
      <Label htmlFor='new'>Nytt passord:</Label>
      <Input id='new' />
      <Label htmlFor='repeat'>Gjenta passord:</Label>
      <Input id='repeat' />
      <Button type='submit' variant='destructive' className='col-span-2'>
        Endre passord
      </Button>
    </form>
  );
}

export { ChangePassword };
