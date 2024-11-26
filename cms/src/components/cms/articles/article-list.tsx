"use client"
import React from 'react'
import ArticleTable from './articles-table'
import TableFilter from './table-filter'
import Link from 'next/link'
import { useScopedI18n } from '@/lib/i18n/client'

export default function ArticleList() {
  const scopeT = useScopedI18n("dashboard.article")
  return (
    <div className='mt-10'>
      {/* Table Buttons  */}
      <div className='flex items-center justify-between'>
        <TableFilter />
        <Link href={"/dashboard/articles/new"} target='_blank' className='bg-slate-900 text-slate-50 shadow hover:bg-slate-900/90 dark:bg-slate-50 dark:text-slate-900 dark:hover:bg-slate-50/90 p-2 rounded-md'>{scopeT("header.newArticle")}</Link>
      </div>
      <ArticleTable />
    </div>
  )
}
