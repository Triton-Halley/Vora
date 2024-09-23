"use client"
import React from 'react'
import Link from 'next/link'
import UserTableFilter from './user-table-filter'
import UserTable from './user-table'

export default function UserList() {
    return (
        <div className='mt-10'>
            {/* Table Buttons  */}
            <div className='flex items-center justify-between'>
                <UserTableFilter />
                <Link href={"/users/new"} target='_blank' className='bg-slate-900 text-slate-50 shadow hover:bg-slate-900/90 dark:bg-slate-50 dark:text-slate-900 dark:hover:bg-slate-50/90 p-2 rounded-md'>New User</Link>
            </div>
            <UserTable />
        </div>
    )
}
