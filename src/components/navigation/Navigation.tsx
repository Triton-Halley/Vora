"use client"
import React, { Fragment } from 'react';
import { Disclosure, DisclosureButton, DisclosurePanel, Menu, MenuButton, MenuItem, MenuItems, Transition } from '@headlessui/react'
import { Bars3Icon, BellIcon, XMarkIcon } from '@heroicons/react/24/outline'
import semilogopng from "@/assets/semilogopng.png";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from 'next/navigation';
import Submenu from './submenu';


export type TNavigationMenu = {
    name: string;
    title: string;
    path: string;
    children?: TNavigationMenu[]
}



const navigation_data: TNavigationMenu[] = [
    {
        name: "departments",
        title: "واحدها",
        path: "/departments",
        children: [
            {
                name: "contactus",
                title: "ارتباط با ما",
                path: "/contact-us",
            },
            {
                name: "partnership-and-cooperation",
                title: "مشارکت و همکاری ",
                path: "/partnership-cooperation",
                children: [
                    {
                        name: "contactus",
                        title: "ارتباط با ما",
                        path: "/contact-us",
                    },
                    {
                        name: "partnership-and-cooperation",
                        title: "مشارکت و همکاری ",
                        path: "/partnership-cooperation",
                    },
                    {
                        name: "feedback",
                        title: "پشنهادات و انتقادات",
                        path: "/feedback",
                    }
                ]
            },
            {
                name: "feedback",
                title: "پشنهادات و انتقادات",
                path: "/feedback",
            }
        ]
    },
    {
        name: "guidAndEducation",
        title: "آموزش و راهنمایی",
        path: "#",
        children: [
            {
                name: "patientGuide",
                title: "راهنمای بیماران",
                path: "/patient-guide"
            },
            {
                name: "patientEducation",
                title: "آموزش بیماران",
                path: "/patient-education"
            },
            {
                name: "staffTraining",
                title: "آموزش پرسنل",
                path: "/staff-training"
            }
        ]
    },
    {
        name: "contactus",
        title: "تماس با ما",
        path: "#",
        children: [
            {
                name: "contactus",
                title: "ارتباط با ما",
                path: "/contact-us",
            },
            {
                name: "partnership-and-cooperation",
                title: "مشارکت و همکاری ",
                path: "/partnership-cooperation",
            },
            {
                name: "feedback",
                title: "پشنهادات و انتقادات",
                path: "/feedback",
            }
        ]
    },

    {
        name: "aboutus",
        title: "درباره ما",
        path: "#",
        children: [
            {
                name: "ourTeam",
                title: "تیم ما",
                path: "/our-team",
            },
            {
                name: "history",
                title: "تاریخچه",
                path: "/history"
            }
        ]
    },

]


export default function Navigation() {
    const path = usePathname();
    return (
        <Disclosure as="nav" className="text-inherit relative">
            {({ open }) => (
                <>
                    <div className="px-4 sm:px-6 lg:px-8">
                        <div className="flex h-16 justify-between">
                            <div className="flex">
                                <div className="flex flex-shrink-0 items-center ml-4">
                                    <Image src={semilogopng} alt={"logo"} width={50} />
                                </div>
                                <div className="hidden  sm:flex sm:space-x-8">
                                    {/* Current: "border-indigo-500 text-gray-900", Default: "border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700" */}
                                    {navigation_data.map((nav, i) => (
                                        <Fragment key={`${nav.name}-${i}`}>
                                            {nav.children ? (<>
                                                <Submenu menu={nav} depth={0} />
                                            </>) : (<Link href={nav.path} className={`inline-flex items-center sm:ml-6 border-b-2  px-1 pt-1 text-sm font-medium  hover:border-gray-300 transition-colors duration-200 hover:text-gray-300 
                                                ${path.includes(nav.path) ? "border-indigo-500 text-white" : "border-transparent text-gray-400"}`}>
                                                {nav.title}
                                            </Link>)}
                                        </Fragment>
                                    ))}
                                </div>
                            </div>
                            <div className="-mr-2 flex items-center sm:hidden">
                                {/* Mobile menu button */}
                                <DisclosureButton className="inline-flex items-center justify-center rounded-md p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-indigo-500">
                                    <span className="sr-only">Open main menu</span>
                                    {open ? (
                                        <XMarkIcon className="block h-6 w-6" aria-hidden="true" />
                                    ) : (
                                        <Bars3Icon className="block h-6 w-6" aria-hidden="true" />
                                    )}
                                </DisclosureButton>
                            </div>
                        </div>
                    </div>

                    <DisclosurePanel className="sm:hidden">
                        <div className="space-y-1 pb-3 pt-2">
                            {/* Current: "bg-indigo-50 border-indigo-500 text-indigo-700", Default: "border-transparent text-gray-500 hover:bg-gray-50 hover:border-gray-300 hover:text-gray-700" */}
                            <DisclosureButton
                                as="a"
                                href="#"
                                className="block border-l-4 border-indigo-500 bg-indigo-50 py-2 pl-3 pr-4 text-base font-medium text-indigo-700"
                            >
                                Dashboard
                            </DisclosureButton>
                            <DisclosureButton
                                as="a"
                                href="#"
                                className="block border-l-4 border-transparent py-2 pl-3 pr-4 text-base font-medium text-gray-500 hover:border-gray-300 hover:bg-gray-50 hover:text-gray-700"
                            >
                                Team
                            </DisclosureButton>
                            <DisclosureButton
                                as="a"
                                href="#"
                                className="block border-l-4 border-transparent py-2 pl-3 pr-4 text-base font-medium text-gray-500 hover:border-gray-300 hover:bg-gray-50 hover:text-gray-700"
                            >
                                Projects
                            </DisclosureButton>
                            <DisclosureButton
                                as="a"
                                href="#"
                                className="block border-l-4 border-transparent py-2 pl-3 pr-4 text-base font-medium text-gray-500 hover:border-gray-300 hover:bg-gray-50 hover:text-gray-700"
                            >
                                Calendar
                            </DisclosureButton>
                        </div>
                    </DisclosurePanel>
                </>
            )}
        </Disclosure>
    );
}



{/* <div>
<nav className={"flex justify-around p-3 items-center gap-x-[40%]"}>
    <div><Image src={semilogopng} alt={"logo"} width={50} /></div>
    <ul className={"flex gap-5 text-white"}>
        <li><Link href={"#"}>خدمات ها</Link></li>
        <li><Link href={"#"}>بلاگ</Link></li>
        <li><Link href={"#"}>موقعیت مکانی</Link></li>
        <li><Link href={"#"}>درباره ما</Link></li>
        <li><Link href={"#"}>تماس با ما</Link></li>
    </ul>
</nav>
</div> */}