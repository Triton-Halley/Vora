import React from 'react'
import ArticleTable from './articles-table'
import TableFilter from './table-filter'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

export default function ArticleList() {
  return (
    <div className='mt-10'>
      {/* Table Buttons  */}
      <div className='flex items-center justify-between'>
        <TableFilter />
        <Link href={"/dashboard/articles/new"} target='_blank' className='bg-slate-900 text-slate-50 shadow hover:bg-slate-900/90 dark:bg-slate-50 dark:text-slate-900 dark:hover:bg-slate-50/90 p-2 rounded-md'>New Article</Link>
      </div>
      <ArticleTable />
    </div>
  )
}
