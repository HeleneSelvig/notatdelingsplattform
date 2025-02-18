import { Button } from '@/components/ui/Button';
import { Link } from '@/components/ui/Link';
import { Menu } from 'lucide-react';

import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuIndicator,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  NavigationMenuViewport,
  navigationMenuTriggerStyle,
} from '@/components/ui/NavigationMenu';

function Header() {
  return (
    <header className='~xs/md:~pl-2/8 ~xs/md:~pr-1/8 ~xs/md:~py-1/3 sticky top-0 mx-auto mb-10 flex w-full max-w-screen-2xl items-center justify-center border-b bg-primary'>
      <div className='flex w-full max-w-screen-2x1 flex-row items-center justify-around pl-[10%]'>
        <span className='flex h-20 flex-[0_0_60%] items-center justify-center pl-60 font-arial text-4xl text-primary-foreground'>
          Notatbanken
        </span>
        <NavigationMenu className='mr-5 flex flex-[0_0_30%]'>
          <NavigationMenuList className='flex flex-grow items-center justify-between'>
            <NavigationMenuItem className='text-center'>
              <Link
                href='/fagoversikt'
                variant='default'
                className='hover:bg-accent'
              >
                <NavigationMenuLink className='pr-2 pl-2'>
                  Fagoversikt
                </NavigationMenuLink>
              </Link>
            </NavigationMenuItem>
            <NavigationMenuItem className='text-center'>
              <Link href='/konto' variant='default' className='hover:bg-accent'>
                <NavigationMenuLink className='pr-2 pl-2'>
                  Min side
                </NavigationMenuLink>
              </Link>
            </NavigationMenuItem>
            <NavigationMenuItem className='text-center'>
              <Link
                href='/favoritter'
                variant='default'
                className='hover:bg-accent'
              >
                <NavigationMenuLink className='pr-2 pl-2'>
                  Favoritter
                </NavigationMenuLink>
              </Link>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>

        <div className='ml-auto flex h-20 flex-[0_0_10%] items-center'>
          <Link href='/' variant='secondary' size='default'>
            Innlogging
          </Link>
        </div>
      </div>
    </header>
  );
}

export { Header };
