"use client";
import { ErrorBlackIcon } from '@/config/assets/icons/svg';
import { useScopedI18n } from '@/lib/i18n/client';
import { useRouter } from 'next/navigation';
import React from 'react'
import { AiOutlineHome } from 'react-icons/ai';
import { LuRefreshCcw } from "react-icons/lu";


export default function error(p: any) {
    const scopT = useScopedI18n("dashboard");
    const router = useRouter()
    return (
        <div className='w-full flex justify-center items-center flex-col my-10 gap-10'>
            <ErrorBlackIcon className="w-20 h-20" />
            <div>
                <p className='font-semibold text-xl'>{scopT("messages.something_went_wrong")}</p>
            </div>
            <div className='bg-gray-900/30 p-2 rounded'>
                {JSON.stringify(p)}
            </div>
            <div className='flex items-center gap-5'>
                <button className='bg-slate-900 text-slate-50 shadow hover:bg-slate-900/90 dark:bg-slate-50 dark:text-slate-900 dark:hover:bg-slate-50/90 p-2 rounded-md flex items-center gap-2' onClick={() => router.replace("/dashboard")}>{scopT("general.back_to_dashboard")} <AiOutlineHome size={24} /> </button>
                <button className='bg-slate-900 text-slate-50 shadow hover:bg-slate-900/90 dark:bg-slate-50 dark:text-slate-900 dark:hover:bg-slate-50/90 p-2 rounded-md flex items-center gap-2' onClick={() => router.refresh()}>{scopT("general.try_again")}<LuRefreshCcw size={24} /> </button>
            </div>
        </div>
    )
}
