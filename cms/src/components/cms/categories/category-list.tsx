"use client"
import React from 'react'
import CategoryTable from './category-table'
import Link from 'next/link'
import CategoryTableFilter from './category-table-filter'
import { useScopedI18n } from '@/lib/i18n/client'

export default function CategoryList() {
    const scopeT = useScopedI18n("dashboard.category")
    return (
        <div className='mt-10'>
            <div className='flex items-center justify-between'>
                <CategoryTableFilter />
                <Link href={"/dashboard/categories/new"} target='_blank' className='bg-slate-900 text-slate-50 shadow hover:bg-slate-900/90 dark:bg-slate-50 dark:text-slate-900 dark:hover:bg-slate-50/90 p-2 rounded-md'>${scopeT("header.newCategory")}</Link>
            </div>
            <CategoryTable />
        </div>
    )
}
