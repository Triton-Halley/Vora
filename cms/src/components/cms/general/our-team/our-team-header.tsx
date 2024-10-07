"use client"
import { useScopedI18n } from '@/lib/i18n/client'
import React from 'react'

export default function OurTeamHeader() {
    const scopeT = useScopedI18n("dashboard")
    return (
        <>
            <h1 className='font-semibold'>{scopeT("ourteam.header.ourteam")}</h1>
        </>
    )
}
