import { TNavigation } from '@/app/dashboard/layout'
import { Application_Layout_Direction } from '@/config/application'
import { useScopedI18n } from '@/lib/i18n/client'
import { Transition, TransitionChild, } from '@headlessui/react'
import { ChevronDownIcon, ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/outline'
import React, { useState } from 'react'

export interface INavigationSubmenuProps {
    data: TNavigation
}
function classNames(...classes: any[]) {
    return classes.filter(Boolean).join(' ')
}
export default function NavigationSubmenu({ data }: INavigationSubmenuProps) {
    const [openDropDown, setOpenDropDown] = useState(false)
    const scopedT = useScopedI18n("dashboard.navigation")
    return (
        <>
            <div
                onClick={() => { setOpenDropDown((prev) => !prev) }}
                className={classNames(
                    data.current
                        ? 'bg-gray-800 text-white'
                        : 'text-gray-400 hover:bg-gray-800 hover:text-white',
                    'group items-center flex gap-x-3 rounded-md p-2 text-sm font-semibold leading-6 cursor-pointer',
                )}
            >
                <data.icon aria-hidden="true" className="h-6 w-6 shrink-0" />
                {scopedT(data.name)}
                {openDropDown ? <ChevronDownIcon className={classNames(`${Application_Layout_Direction === "rtl" ? "mr-auto" : "ml-auto"}`, 'h-4 w-4')} /> : Application_Layout_Direction === "rtl" ? <ChevronRightIcon className={classNames('h-4 w-4 mr-auto')} /> : <ChevronLeftIcon className={classNames('h-4 w-4 ml-auto')} />}
            </div>
            <div className={classNames(`${Application_Layout_Direction === "rtl" ? "mr-7" : "ml-7"}`, "space-y-1")}>
                <Transition show={openDropDown}>
                    {data?.childNav!.map((item) => (
                        <>
                            {item.childNav ? <NavigationSubmenu data={item} /> : <TransitionChild><li key={item.name} className={classNames(`transition ease-in-out`,
                                `data-[enter]:duration-100 data-[enter]:opacity-100`,
                                `data-[closed]:opacity-50`,
                                `data-[closed]:opacity-0 data-[closed]:duration-100`
                            )}>
                                <a
                                    href={item.href}
                                    className={classNames(
                                        item.current
                                            ? 'bg-gray-800 text-white'
                                            : 'text-gray-400 hover:bg-gray-800 hover:text-white',
                                        'group flex gap-x-3 rounded-md p-2 text-sm font-semibold leading-6',
                                    )}
                                >
                                    <item.icon aria-hidden="true" className="h-6 w-6 shrink-0" />
                                    {scopedT(item.name)}
                                </a>
                            </li></TransitionChild>}
                        </>
                    )
                    )}
                </Transition >
            </div>
        </>
    )
}
