"use client"
import { useScopedI18n } from '@/lib/i18n/client'
import React from 'react'

export default function UserHeader() {
    const scopeT = useScopedI18n("dashboard")
    return (
        <>
            <h1 className='font-semibold'>{scopeT("user.header.users")}</h1>
        </>
    )
}
