"use client"
import { useScopedI18n } from '@/lib/i18n/client'
import React from 'react'


export default function StocksHeader() {
    const scopedT = useScopedI18n("dashboard.stocks")
    return (
        <>
            <h1 className='font-semibold'>{scopedT("header.stocks")}</h1>
        </>
    )
}
