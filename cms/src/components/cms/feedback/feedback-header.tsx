"use client"
import { useScopedI18n } from '@/lib/i18n/client'
import React from 'react'
export default function FeedbackHeader() {
    const scopeT = useScopedI18n("dashboard.feedback.headers")
    return (
        <div>
            <h1 className='font-semibold'>{scopeT("feedback")}</h1>
        </div>
    )
}
