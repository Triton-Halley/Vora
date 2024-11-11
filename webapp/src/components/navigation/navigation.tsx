"use client"
import React, { Fragment } from 'react';
import { Disclosure, DisclosureButton, DisclosurePanel } from '@headlessui/react'
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline'
import semilogopng from "@/assets/semilogopng.png";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from 'next/navigation';
import Submenu from './submenu';
import SubmenuMobile from './submenu-mobile';

export type TNavigationMenu = {
    name: string;
    title: string;
    path: string;
    children?: TNavigationMenu[];
    icon?: any
}

const navigation_data: TNavigationMenu[] = [
    {
        name: "home",
        title: "خانه",
        path: "/",
    },
    {
        name: "departments",
        title: "واحدها",
        path: "/departments",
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
    {
        name: "location",
        title: "موقعیت مکانی",
        path: "#",
        children: [
            {
                name: "neshan",
                title: "نشان",
                path: "https://neshan.org/maps/routing/car/destination/35.485808,51.697224/poi_hash/bb87ecd2c3363a1fb94a244ca87898a3#c35.486-51.698-19z-0p"
            },
            {
                name: "balad",
                title: "بلد",
                path: "https://balad.ir/directions/driving?destination=51.6970796%2C35.485798#15/35.48615/51.70137"
            },
            {
                name: "google",
                title: "گوگل مپ",
                path: "https://www.google.com/maps/dir//%D8%A7%D9%84%D9%87%D9%8A%D9%87+%D9%81%D8%A7%D8%B2+2%D8%8C%D8%B4%D9%87%D8%B1%DA%A9+%D8%A7%D9%85%D8%A7%D9%85+%D8%B1%D8%B6%D8%A7+(%D8%B9)%D8%8C+%D8%A7%D8%B3%D8%AA%D8%A7%D9%86+%D8%AA%D9%87%D8%B1%D8%A7%D9%86%D8%8C%D8%8C+%D8%A8%DB%8C%D9%85%D8%A7%D8%B1%D8%B3%D8%AA%D8%A7%D9%86+%D8%A7%D9%84%D9%85%D9%87%D8%AF%DB%8C+%D9%BE%D8%A7%DA%A9%D8%AF%D8%B4%D8%AA,+Iran%E2%80%AD/@35.485695,51.6954343,17.5z/data=!4m8!4m7!1m0!1m5!1m1!1s0x3f91c121308247e3:0x4a8b4fa12caf9261!2m2!1d51.6970796!2d35.485798?entry=ttu&g_ep=EgoyMDI0MTAwMi4xIKXMDSoASAFQAw%3D%3D"
            }
        ]
    }

]
export interface INavigationProps {
    color?: string
}
export default function Navigation(props?: INavigationProps) {
    const path = usePathname();
    return (
        <Disclosure as="nav" className="relative !text-inherit">
            {({ open }) => (
                <>
                    <div className="px-4 sm:px-6 lg:px-8">
                        <div className="flex h-16 justify-between">
                            <div className="flex max-md:hidden">
                                <div className="flex flex-shrink-0 items-center ml-4">
                                    <Link href={"/"}><Image src={semilogopng} alt={"logo"} width={50} /></Link>
                                </div>
                                <div className={`flex gap-5 items-center ${props?.color ? props?.color : "text-white"}`}>
                                    {/* Current: "border-indigo-500 text-gray-900", Default: "border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700" */}
                                    {navigation_data.map((nav, i) => (
                                        <Fragment key={`${nav.name}-${i}`}>
                                            {nav.children ? (<div>
                                                <Submenu menu={nav} depth={0} />
                                            </div>) : (<Link href={nav.path} className={`text-[1rem] text-lg transition-colors duration-200 hover:text-indigo-500 
                                                ${path.includes(nav.path) ? "text-indigo-500" : "text-inherit"}`}>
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

                    <DisclosurePanel className="sm:hidden z-60 absolute w-full border-t">
                        <div className="space-y-1 p-5 z-60 bg-white w-full">

                            {/* Current: "bg-indigo-50 border-indigo-500 text-indigo-700", Default: "border-transparent text-gray-500 hover:bg-gray-50 hover:border-gray-300 hover:text-gray-700" */}
                            {navigation_data.map((nav, i) => (
                                <Fragment key={`${nav.name}-${i}`}>
                                    {nav.children ? (<div className='px-1 py-2 border-t rounded-t-sm border-gray-100'>
                                        <SubmenuMobile menu={nav} depth={0} />
                                    </div>) : (<Link href={nav.path} className={`text-[1rem] font-semibold  transition-colors duration-200 hover:text-indigo-500 
                                                ${path.includes(nav.path) ? "text-indigo-500" : "text-inherit"}`}>
                                        {nav.title}
                                    </Link>)}
                                </Fragment>
                            ))}
                        </div>
                    </DisclosurePanel>
                </>
            )}
        </Disclosure>
    );
}
