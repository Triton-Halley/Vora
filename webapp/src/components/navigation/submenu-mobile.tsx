import React, { Fragment, useState } from 'react'
import Link from 'next/link'
import { TNavigationMenu } from './navigation';
import { ChevronDownIcon, ChevronLeftIcon } from '@heroicons/react/20/solid'

export interface ISubmenuMobileProps {
    menu: TNavigationMenu;
    depth: number;
}


export default function SubmenuMobile({ menu, depth }: ISubmenuMobileProps) {
    const [showSubmenu, setShowSubmenu] = useState(false)
    return (
        <div>
            <div className='flex items-center gap-1 cursor-pointer' onClick={() => setShowSubmenu((prev) => !prev)}>
                <span className='font-semibold'>{menu.title}</span>
                {depth === 0 ? <ChevronDownIcon className="h-5 w-5" /> : <ChevronLeftIcon className="h-5 w-5" />}
            </div>
            <div className={`p-4 ${showSubmenu ? "block" : "hidden"} z-[100] text-sm font-semibold leading-6  `}>
                {menu.children && menu.children.map((item, i) => (
                    <Fragment key={`${item.name}-${i}-submenu`}>
                        {item.children ? (<span className='block p-2'><SubmenuMobile menu={item} depth={depth + 1} /></span>) : (<Link href={item.path} className="block p-2 font-normal hover:text-indigo-600 cursor-pointer">
                            {item.title}
                        </Link>)}

                    </Fragment>
                ))}
            </div>
        </div>

    )
}
