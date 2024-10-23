"use client"
import { WarningBlackIcon } from '@/config/assets/icons/svg';
import { useScopedI18n } from '@/lib/i18n/client';
import { useRouter } from 'next/navigation';
import React from 'react'
import { AiOutlineHome } from 'react-icons/ai';

export default function NotFoundPage() {
  const scopT = useScopedI18n("dashboard");
  const router = useRouter()
  return (
    <div className='w-full flex justify-center items-center flex-col gap-10 h-screen'>
      <WarningBlackIcon className="w-20 h-20" />
      <p className='font-bold text-xl'>404</p>
      <div>
        <p className='font-semibold text-2xl text-center'>{scopT("general.not_found")}</p>
        <p className='text-lg'>{scopT("general.not_found_message")}</p>
      </div>
      <div className='flex items-center gap-5'>
        <button className='bg-slate-900 text-slate-50 shadow hover:bg-slate-900/90 dark:bg-slate-50 dark:text-slate-900 dark:hover:bg-slate-50/90 p-2 rounded-md flex items-center gap-2' onClick={() => router.replace("/dashboard")}>{scopT("general.back_to_dashboard")} <AiOutlineHome size={24} /> </button>
      </div>
    </div>
  )
}
