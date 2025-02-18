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
} from "@/components/ui/NavigationMenu"



function Header() {
  return (
    <header className='~xs/md:~pl-2/8 ~xs/md:~pr-1/8 ~xs/md:~py-1/3 sticky top-0 mx-auto mb-10 flex w-full max-w-screen-2xl items-center justify-center border-b bg-primary'>
      <div className='flex w-full max-w-screen-2x1 flex-row items-center justify-around pl-[10%]'>
        <span className='flex h-20 items-center justify-center font-arial text-4xl text-primary-foreground flex-[0_0_60%] pl-60' >
          Notatbanken
        </span>
        <NavigationMenu className='flex flex-[0_0_30%] mr-5'>
          <NavigationMenuList className='flex flex-grow items-center justify-between'>
            <NavigationMenuItem className='text-center'>
              <Link href='/fagoversikt' variant='default' className='hover:bg-accent'>
                <NavigationMenuLink className='pl-2 pr-2'>Fagoversikt</NavigationMenuLink>
              </Link>
            </NavigationMenuItem>
            <NavigationMenuItem className='text-center'>
              <Link href='/fagoversikt' variant='default' className='hover:bg-accent'>
                <NavigationMenuLink className='pl-2 pr-2'>Min side</NavigationMenuLink>
              </Link>
            </NavigationMenuItem>
            <NavigationMenuItem className='text-center'>
              <Link href='/fagoversikt' variant='default' className='hover:bg-accent'>
                <NavigationMenuLink className='pl-2 pr-2'>Favoritter</NavigationMenuLink>
              </Link>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>


        <div className='ml-auto flex h-20 items-center flex-[0_0_10%]'>
          <Link href='/' variant='secondary' size='default'>
            Innlogging
          </Link>
        </div>
      </div>
    </header>
  );
}

export { Header };
