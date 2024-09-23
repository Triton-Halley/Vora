"use client";
import { useSignoutMutation } from '@/hooks/api-hooks/UseAuth'
import { useRouter } from 'next/navigation'
import React from 'react'
import { toast } from 'sonner';
import { Fragment } from 'react'
import { Popover, PopoverButton, PopoverPanel, Transition } from '@headlessui/react'
import { Icons } from '../icons';

export default function Header() {
    const { mutateAsync: signout } = useSignoutMutation()
    const router = useRouter()
    const onSignout = async function () {
        signout(undefined, {
            onSuccess(data) {
                toast.success(data.message)
                router.push("/");
            }
        })
    }

    return (
        <div className='bg-[#15161b] w-full  text-white flex justify-between p-2'>
            <div></div>
            <div>
                <Popover className="relative">
                    <PopoverButton className="inline-flex items-center gap-x-1 text-sm font-semibold leading-6 text-gray-900">
                        <span className="inline-block h-8 w-8 overflow-hidden rounded-full bg-gray-100">
                            <svg className="h-full w-full text-gray-300" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M24 20.993V24H0v-2.996A14.977 14.977 0 0112.004 15c4.904 0 9.26 2.354 11.996 5.993zM16.002 8.999a4 4 0 11-8 0 4 4 0 018 0z" />
                            </svg>
                        </span>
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
                        <PopoverPanel className="absolute left-1/2 z-10 mt-5 flex w-screen max-w-min -translate-x-[90%] ">
                            <div className="w-56 shrink rounded-xl bg-white p-4 text-sm font-semibold leading-6 text-gray-900 shadow-lg ring-1 ring-gray-900/5">
                                <span className="p-2 hover:text-indigo-600 flex items-center gap-2 cursor-pointer" onClick={() => { onSignout() }}>
                                    Signout <Icons.logout />
                                </span>
                            </div>
                        </PopoverPanel>
                    </Transition>
                </Popover>
            </div>
        </div>

    )
}
