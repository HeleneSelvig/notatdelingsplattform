'use client';

import { Listbox, Transition } from '@headlessui/react';
import {
  ComputerDesktopIcon,
  MoonIcon,
  SunIcon,
} from '@heroicons/react/20/solid';
import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';

function classNames(...classes: string[]) {
  return classes.filter(Boolean).join(' ');
}

type ThemeOption = {
  id: string;
  name: string;
  icon: React.ReactNode;
};

const themeOptions: ThemeOption[] = [
  {
    id: 'light',
    name: 'Light',
    icon: <SunIcon className='size-5' />,
  },
  {
    id: 'dark',
    name: 'Dark',
    icon: <MoonIcon className='size-5' />,
  },
  {
    id: 'system',
    name: 'System',
    icon: <ComputerDesktopIcon className='size-5' />,
  },
];

export default function DarkModeSelector() {
  const [selected, setSelected] = useState<ThemeOption | null>(null);
  const { setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    if (selected?.id === 'system') {
      setTheme('system');
      setSelected(themeOptions[2]);
    } else if (selected?.id === 'dark') {
      setTheme('dark');
      setSelected(themeOptions[1]);
    } else if (selected?.id === 'light') {
      setTheme('light');
      setSelected(themeOptions[0]);
    }
  }, [selected, setTheme]);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
    // biome-ignore lint/style/noUselessElse: <explanation>
  } else {
    return (
      <Listbox value={selected} onChange={setSelected}>
        {({ open }) => (
          <div className='relative'>
            <Listbox.Button className='flex items-center'>
              <MoonIcon
                className='hidden size-5 text-gray-900 dark:inline dark:text-gray-50'
                aria-hidden='true'
              />

              <SunIcon
                className='size-5 text-gray-900 dark:hidden dark:text-gray-50'
                aria-hidden='true'
              />
            </Listbox.Button>

            <Transition
              show={open}
              enter='transition ease-out duration-100'
              enterFrom='opacity-0'
              enterTo='opacity-100'
              leave='transition ease-in duration-100'
              leaveFrom='opacity-100'
              leaveTo='opacity-0'
            >
              <Listbox.Options className='absolute top-full right-0 z-50 mt-8 w-36 list-none overflow-hidden rounded-lg bg-white py-1 text-sm shadow-lg ring-1 ring-slate-900/10 dark:bg-slate-800 dark:ring-0'>
                {themeOptions.map((themeOption) => (
                  <Listbox.Option
                    key={themeOption.id}
                    className={({ active, selected }) =>
                      classNames(
                        active
                          ? 'bg-gray-600/10 text-purple-600 dark:bg-gray-600/30 dark:text-purple-300'
                          : 'text-gray-900 dark:text-gray-50',
                        selected
                          ? 'text-purple-600 dark:text-purple-300'
                          : 'text-gray-900 dark:text-gray-50',
                        'relative ml-0 cursor-default py-2 pr-9 pl-3',
                      )
                    }
                    value={themeOption}
                  >
                    {({ selected }) => (
                      <div className='flex cursor-pointer items-center px-2 py-1'>
                        <span className='mr-4 flex-shrink-0 font-semibold'>
                          {themeOption.icon}
                        </span>
                        <span
                          className={classNames(
                            selected ? 'font-semibold' : 'font-normal',
                            'ml-3 block',
                          )}
                        >
                          {themeOption.name}
                        </span>
                      </div>
                    )}
                  </Listbox.Option>
                ))}
              </Listbox.Options>
            </Transition>
          </div>
        )}
      </Listbox>
    );
  }
}
