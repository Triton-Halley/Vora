"use client"
import { useScopedI18n } from '@/lib/i18n/client'
import React from 'react'

export default function OurTeamRoleHeader() {
    const scopeT = useScopedI18n("dashboard")
    return (
        <div>
            <h1 className='font-semibold'>{scopeT("ourteamRole.header.teamRole")}</h1>
        </div>
    )
}
