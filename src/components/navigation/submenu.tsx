import React, { Fragment } from 'react'
import { TNavigationMenu } from './navigation'
import { Popover, PopoverButton, PopoverPanel, Transition } from '@headlessui/react'
import { ChevronDownIcon, ChevronLeftIcon } from '@heroicons/react/20/solid'

import Link from 'next/link'

export interface ISubmenuProps {
    menu: TNavigationMenu;
    depth: number;
}

export default function Submenu({ menu, depth }: ISubmenuProps) {
    return (
        <Popover className="relative z-50">
            <PopoverButton className="inline-flex items-center gap-x-1 text-sm font-semibold leading-6 text-gray-900 outline-none">
                <span>{menu.title}</span>
                {depth === 0 ? <ChevronDownIcon className="h-5 w-5" /> : <ChevronLeftIcon className="h-5 w-5" />}

            </PopoverButton>

            <Transition
                as={Fragment}
                enter="transition ease-out duration-200"
                enterFrom="opacity-0 translate-y-1"
                enterTo="opacity-100 translate-y-0"
                leave="transition ease-in duration-150"
                leaveFrom="opacity-100 translate-y-0"
                leaveTo="opacity-0 translate-y-1"
            >
                <PopoverPanel className="absolute left-1/2 z-10 mt-5 flex w-screen max-w-min -translate-x-1/2 px-4">
                    <div className="w-56 shrink rounded-xl bg-white p-4 text-sm font-semibold leading-6 text-gray-900 shadow-lg ring-1 ring-gray-900/5">
                        {menu.children && menu.children.map((item, i) => (
                            <Fragment key={`${item.name}-${i}-submenu`}>
                                {item.children ? (<Submenu menu={item} depth={depth + 1} />) : (<Link href={item.path} className="block p-2 hover:text-indigo-600">
                                    {item.title}
                                </Link>)}

                            </Fragment>
                        ))}
                    </div>
                </PopoverPanel>
            </Transition>
        </Popover>
    )
}
