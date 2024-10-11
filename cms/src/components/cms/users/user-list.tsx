"use client"
import React from 'react'
import Link from 'next/link'
import UserTableFilter from './user-table-filter'
import UserTable from './user-table'
import { useScopedI18n } from '@/lib/i18n/client'

export default function UserList() {
    const scopeT = useScopedI18n("dashboard.user")
    return (
        <div className='mt-10'>
            {/* Table Buttons  */}
            <div className='flex items-center justify-between'>
                <UserTableFilter />
                <Link href={"/dashboard/users/new"} target='_blank' className='bg-slate-900 text-slate-50 shadow hover:bg-slate-900/90 dark:bg-slate-50 dark:text-slate-900 dark:hover:bg-slate-50/90 p-2 rounded-md'>${scopeT("header.newUser")}</Link>
            </div>
            <UserTable />
        </div>
    )
}
