'use client'
import {
  Dialog, DialogBackdrop, DialogPanel, TransitionChild, Menu,
  MenuButton,
  MenuItem,
  MenuItems,
} from '@headlessui/react'
import {
  Bars3Icon,
  BriefcaseIcon,
  DocumentDuplicateIcon,
  HomeIcon,
  NewspaperIcon,
  PhotoIcon,
  QuestionMarkCircleIcon,
  TagIcon,
  UsersIcon,
  BellIcon,
  XMarkIcon,
  Cog6ToothIcon,
  ChatBubbleLeftEllipsisIcon,
  ChatBubbleBottomCenterTextIcon,
  ChatBubbleLeftRightIcon,
  ClipboardDocumentListIcon,
  InboxIcon,
  ArchiveBoxIcon,
  BuildingOfficeIcon,
  UserGroupIcon,
  PresentationChartBarIcon,
  PaintBrushIcon,
  WifiIcon,
  CircleStackIcon,
  ArrowLeftStartOnRectangleIcon,
  DocumentTextIcon,
} from '@heroicons/react/24/outline'
import { Fragment, useState } from "react";
import { IoPlanetSharp } from "react-icons/io5";
import NavigationSubmenu from "@/components/cms/navigation/navigation-submenu";
import { Application_Layout_Direction, dashboardPagesURL } from '@/config/application';
import { ChevronDownIcon } from '@heroicons/react/20/solid'
import { useScopedI18n } from '@/lib/i18n/client';
import Link from 'next/link';
import { useSignoutMutation } from '@/hooks/api-hooks/UseAuth';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';

function classNames(...classes: any[]) {
  return classes.filter(Boolean).join(' ')
}

export type TNavigation = {
  name: string,
  href?: string,
  icon: any,
  current?: boolean,
  childNav?: TNavigation[]
}

const navigation: TNavigation[] = [
  { name: 'dashboard', href: dashboardPagesURL.home, icon: HomeIcon, current: true },
  {
    name: "content",
    icon: DocumentDuplicateIcon,
    childNav: [
      { name: 'articles', href: dashboardPagesURL.articles, icon: NewspaperIcon, current: false },
      { name: 'services', href: '#', icon: BriefcaseIcon, current: false },
      { name: 'gallery', href: dashboardPagesURL.categories, icon: PhotoIcon, current: false },
      { name: 'categories', href: dashboardPagesURL.categories, icon: TagIcon, current: false },
      { name: 'faq', href: dashboardPagesURL.faq, icon: QuestionMarkCircleIcon, current: false },
    ]
  },
  {
    name: "communication",
    icon: ChatBubbleLeftEllipsisIcon,
    childNav: [
      { name: 'smspanel', href: '#', icon: ChatBubbleBottomCenterTextIcon, current: false },
      { name: 'comments', href: dashboardPagesURL.comments, icon: ChatBubbleLeftRightIcon, current: false },
      { name: 'feedback', href: dashboardPagesURL.feedback, icon: DocumentTextIcon, current: false },
      { name: 'partnership', href: dashboardPagesURL.partnership, icon: ClipboardDocumentListIcon, current: false },
      { name: 'contactus', href: dashboardPagesURL.contactUs, icon: InboxIcon, current: false },
    ]
  },
  {
    name: "assets",
    icon: ArchiveBoxIcon,
    childNav: [
      { name: 'sections', href: '#', icon: BuildingOfficeIcon, current: false },
      { name: 'ourteam', href: dashboardPagesURL.ourteam, icon: UserGroupIcon, current: false },
      { name: 'roles', href: dashboardPagesURL.ourteamRole, icon: ClipboardDocumentListIcon, current: false },
      { name: 'stocks', href: dashboardPagesURL.stocks, icon: PresentationChartBarIcon, current: false },
    ]
  },
  {
    name: "settings",
    icon: Cog6ToothIcon,
    childNav: [
      { name: 'users', href: dashboardPagesURL.users, icon: UsersIcon, current: false },
      { name: 'theme', href: '#', icon: PaintBrushIcon, current: false },
      { name: 'connectionnode', href: '#', icon: WifiIcon, current: false },
      { name: 'Storage', href: '#', icon: CircleStackIcon, current: false },
    ]
  },

]
const userNavigation = [
  { name: 'Your profile', href: '#' },
  { name: 'Sign out', href: '#' },
]
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const scopedT = useScopedI18n("dashboard")
  const { mutateAsync: signout } = useSignoutMutation()
  const router = useRouter()
  const onSignout = function () {
    signout(undefined, {
      onSuccess(data) {
        toast.success(data.message)
        router.push("/");
      }
    })
  }
  return (
    <>
      <div>
        <Dialog open={sidebarOpen} onClose={setSidebarOpen} className="relative z-50 lg:hidden">
          <DialogBackdrop
            transition
            className="fixed inset-0 bg-gray-900/80 transition-opacity duration-300 ease-linear data-[closed]:opacity-0"
          />

          <div className="fixed inset-0 flex">
            <DialogPanel
              transition
              className={`relative  flex w-full max-w-xs flex-1 transform transition duration-300 ease-in-out data-[closed]:${Application_Layout_Direction === "rtl" ? "translate-x-full" : "-translate-x-full"}`}
            >
              <TransitionChild>
                <div className={`absolute ${Application_Layout_Direction === "rtl" ? "right-full" : "left-full"} top-0 flex w-16 justify-center pt-5 duration-300 ease-in-out data-[closed]:opacity-0`}>
                  <button type="button" onClick={() => setSidebarOpen(false)} className="-m-2.5 p-2.5">
                    <span className="sr-only">Close sidebar</span>
                    <XMarkIcon aria-hidden="true" className="h-6 w-6 text-white" />
                  </button>
                </div>
              </TransitionChild>
              {/* Sidebar component, swap this element with another sidebar if you like */}
              <div className="flex grow flex-col gap-y-5 overflow-y-auto bg-gray-900 px-6 pb-4 ring-1 ring-white/10">
                <div className="flex h-16 shrink-0 items-center gap-x-4">
                  <IoPlanetSharp className="w-8 h-8 text-white" />
                  <h1 className='text-white font-bold text-xl'>{scopedT("name")}</h1>
                </div>
                <nav className="flex flex-1 flex-col">
                  <ul role="list" className="-mx-2 space-y-1">
                    {navigation.map((item) => (
                      <Fragment key={item.name}>
                        {item?.childNav ? <NavigationSubmenu data={item} /> : <li >
                          <Link
                            href={item.href || "#"}
                            className={classNames(
                              item.current
                                ? 'bg-gray-800 text-white'
                                : 'text-gray-400 hover:bg-gray-800 hover:text-white',
                              'group flex gap-x-3 rounded-md p-2 text-sm font-semibold leading-6',
                            )}
                          >
                            <item.icon aria-hidden="true" className="h-6 w-6 shrink-0" />
                            {/* @ts-ignore */}
                            {scopedT(`navigation.${item.name}`)}
                          </Link>
                        </li>}
                      </Fragment>
                    ))}
                  </ul>
                </nav>
              </div>
            </DialogPanel>
          </div>
        </Dialog>

        {/* Static sidebar for desktop */}
        <div className="hidden lg:fixed lg:inset-y-0 lg:z-50 lg:flex lg:w-72 lg:flex-col">
          {/* Sidebar component, swap this element with another sidebar if you like */}
          <div className="flex grow flex-col gap-y-5 overflow-y-auto bg-gray-900 px-6 pb-4">
            <div className="flex h-16 shrink-0 items-center gap-x-4">
              <IoPlanetSharp className="w-8 h-8 text-white" />
              <h1 className='text-white font-bold text-xl'>{scopedT("name")}</h1>
            </div>
            <nav className="flex flex-1 flex-col">
              <ul role="list" className="-mx-2 space-y-1">
                {navigation.map((item) => (
                  <Fragment key={item.name}>
                    {item?.childNav ? <NavigationSubmenu data={item} /> : <li >
                      <Link
                        href={item.href || "#"}
                        className={classNames(
                          item.current
                            ? 'bg-gray-800 text-white'
                            : 'text-gray-400 hover:bg-gray-800 hover:text-white',
                          'group flex gap-x-3 rounded-md p-2 text-sm font-semibold leading-6',
                        )}
                      >
                        <item.icon aria-hidden="true" className="h-6 w-6 shrink-0" />
                        {/* @ts-ignore */}
                        {scopedT(`navigation.${item.name}`)}
                      </Link>
                    </li>}
                  </Fragment>
                ))}
              </ul>
            </nav>
          </div>
        </div>

        <div className={`${Application_Layout_Direction === "rtl" ? "lg:pr-72" : "lg:pl-72"}`}>
          <div className="sticky top-0 z-40 flex h-16 shrink-0 items-center gap-x-4 border-b border-gray-200 bg-white px-4 shadow-sm sm:gap-x-6 sm:px-6 lg:px-8 ">
            <button type="button" onClick={() => setSidebarOpen(true)} className="-m-2.5 p-2.5 text-gray-700 lg:hidden">
              <span className="sr-only">Open sidebar</span>
              <Bars3Icon aria-hidden="true" className="h-6 w-6" />
            </button>

            {/* Separator */}
            <div aria-hidden="true" className="h-6 w-px bg-gray-900/10 lg:hidden" />

            <div className="flex flex-1 gap-x-4 self-stretch justify-end lg:gap-x-6">
              <div className="flex items-center gap-x-4 lg:gap-x-6">
                <button type="button" className="-m-2.5 p-2.5 text-gray-400 hover:text-gray-500">
                  <span className="sr-only">View notifications</span>
                  <BellIcon aria-hidden="true" className="h-6 w-6" />
                </button>

                {/* Separator */}
                <div aria-hidden="true" className="hidden lg:block lg:h-6 lg:w-px lg:bg-gray-900/10" />

                {/* Profile dropdown */}
                <Menu as="div" className="relative ">
                  <MenuButton className="-m-1.5 flex items-center p-1.5">
                    <span className="sr-only">Open user menu</span>
                    <span className="inline-block h-8 w-8 overflow-hidden rounded-full bg-gray-100">
                      <svg className="h-full w-full text-gray-300" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M24 20.993V24H0v-2.996A14.977 14.977 0 0112.004 15c4.904 0 9.26 2.354 11.996 5.993zM16.002 8.999a4 4 0 11-8 0 4 4 0 018 0z" />
                      </svg>
                    </span>
                    <span className="hidden lg:flex lg:items-center">
                      <span aria-hidden="true" className="ml-4 text-sm font-semibold leading-6 text-gray-900">
                        {/* Logged in User,  username  */}
                      </span>
                      <ChevronDownIcon aria-hidden="true" className="ml-2 h-5 w-5 text-gray-400" />
                    </span>
                  </MenuButton>
                  <MenuItems
                    transition
                    className="absolute right-0 z-10 mt-2.5 w-32 origin-top-right rounded-md bg-white py-2 shadow-lg ring-1 ring-gray-900/5 transition focus:outline-none data-[closed]:scale-95 data-[closed]:transform data-[closed]:opacity-0 data-[enter]:duration-100 data-[leave]:duration-75 data-[enter]:ease-out data-[leave]:ease-in"
                  >
                    <MenuItem>
                      <span
                        className="flex items-center gap-2 px-3 py-1 cursor-pointer text-sm leading-6 text-gray-900 data-[focus]:bg-gray-50"
                        onClick={() => onSignout()}
                      >
                        {scopedT("navigation.signout")}
                        <ArrowLeftStartOnRectangleIcon className='w-6 h-6' />
                      </span>
                    </MenuItem>


                  </MenuItems>
                </Menu>
              </div>
            </div>
          </div>
        </div>
        <main className={`${Application_Layout_Direction === "rtl" ? "lg:pr-72" : "lg:pl-72"} py-10 `}>
          <div className="px-4 sm:px-6 lg:px-8">{children}</div>
        </main>
      </div>
    </>
  );
}
