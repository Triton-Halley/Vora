import React from 'react'
import OurTeamRoleHeader from './our-team-role-header'
import OurTeamRoleList from './our-team-role-list'
import { TPageableResponse } from '@/@types/type'
import { TGetRoleResponse } from '@/services/api/ourteamrole-api'

export interface IDashboardOurTeamRoleProps {
    data: TPageableResponse<TGetRoleResponse>
}

export default function DashboardOurTeamRole({ data }: IDashboardOurTeamRoleProps) {
    return (
        <div className='p-5'>
            <OurTeamRoleHeader />
            <OurTeamRoleList data={data} />
        </div>
    )
}
