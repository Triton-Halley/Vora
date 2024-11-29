"use client"
import React from 'react'
import OurTeamRoleTableFilter from './our-team-role-table-filter'
import Link from 'next/link'
import { dashboardPagesURL } from '@/config/application'
import { useScopedI18n } from '@/lib/i18n/client'
import OurTeamRoleTable from './our-team-role-table'
import { TPageableResponse } from '@/@types/type'
import { TGetRoleResponse } from '@/services/api/ourteamrole-api'

export interface IOurTeamRoleListProps {
    data: TPageableResponse<TGetRoleResponse>
}

export default function OurTeamRoleList({ data }: IOurTeamRoleListProps) {
    const scopeT = useScopedI18n("dashboard")
    return (
        <div className='mt-10'>
            <div className='flex items-center justify-between'>
                <OurTeamRoleTableFilter />
                <Link href={`${dashboardPagesURL.ourteamRole}/new`} className='bg-slate-900 text-slate-50 shadow hover:bg-slate-900/90 dark:bg-slate-50 dark:text-slate-900 dark:hover:bg-slate-50/90 p-2 rounded-md'>{scopeT("ourteamRole.buttons.create_role")}</Link>
            </div>
            <OurTeamRoleTable data={data} />
        </div>
    )
}
