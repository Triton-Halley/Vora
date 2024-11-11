"use client"
import { TPageableResponse } from '@/@types/type'
import { TGetStockResponse } from '@/services/api/stock-api'
import React from 'react'
import StockTableFilter from './stock-table-filter'
import Link from 'next/link'
import { useScopedI18n } from '@/lib/i18n/client'
import StocksTable from './stocks-table'

export interface IStocksListProps {
    data: TPageableResponse<TGetStockResponse>
}

export default function StocksList(props: IStocksListProps) {
    const scopeT = useScopedI18n("dashboard.stocks")
    return (
        <div className='mt-10'>
            <div className='flex items-center justify-between'>
                <StockTableFilter />
                <Link href={"/dashboard/general-settings/stocks/new"} className='bg-slate-900 text-slate-50 shadow hover:bg-slate-900/90 dark:bg-slate-50 dark:text-slate-900 dark:hover:bg-slate-50/90 p-2 rounded-md'>{scopeT("buttons.create_stock")}</Link>
            </div>
            <StocksTable data={props.data} />
        </div>
    )
}
