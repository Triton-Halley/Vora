"use client"
import { useScopedI18n } from '@/lib/i18n/client'
import React from 'react'

export default function ContactusHeader() {
    const scopeT = useScopedI18n("dashboard")
    return (
        <div>
            <h1 className='font-semibold'>{scopeT("contactus.header.contactus")}</h1>
        </div>
    )
}
