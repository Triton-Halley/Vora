"use client"
import { useScopedI18n } from '@/lib/i18n/client'
import Link from 'next/link'
import React from 'react'
import FaqTableFilter from './faq-table-filter';
import FaqTable from './faq-table';

export default function FaqList() {
    const scopeT = useScopedI18n("dashboard");
    return (
        <div className='mt-10'>
            <div className='flex items-center justify-between'>
                <FaqTableFilter />
                <Link href={"/dashboard/general-settings/faq/new"} target='_blank' className='bg-slate-900 text-slate-50 shadow hover:bg-slate-900/90 dark:bg-slate-50 dark:text-slate-900 dark:hover:bg-slate-50/90 p-2 rounded-md'>{scopeT("faq.filterButton.newfaq")}</Link>
            </div>
            <FaqTable />
        </div>
    )
}
