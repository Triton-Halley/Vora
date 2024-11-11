"use client"
import { useScopedI18n } from '@/lib/i18n/client'
import Link from 'next/link'
import React from 'react'
import OurTeamTableFilter from './our-team-table-filter';
import OurTeamTable from './our-team-table';
import { TPageableResponse } from '@/@types/type';
import { TGetOurTeamResponse } from '@/services/api/ourteam-api';


export interface IOurTeamListProps {
    data: TPageableResponse<TGetOurTeamResponse>
}

export default function OurTeamList(props: IOurTeamListProps) {
    const scopeT = useScopedI18n("dashboard");
    return (
        <div className='mt-10'>
            <div className='flex items-center justify-between'>
                <OurTeamTableFilter />
                <Link href={"/dashboard/general-settings/our-team/new"} target='_blank' className='bg-slate-900 text-slate-50 shadow hover:bg-slate-900/90 dark:bg-slate-50 dark:text-slate-900 dark:hover:bg-slate-50/90 p-2 rounded-md'>{scopeT("ourteam.buttons.create_profile")}</Link>
            </div>
            <OurTeamTable data={props.data} />
        </div>
    )
}
