import React from 'react'
import OurTeamHeader from './our-team-header'
import OurTeamList from './our-team-list'
import { TPageableResponse } from '@/@types/type'
import { TGetOurTeamResponse } from '@/services/api/ourteam-api'

export interface IDashboardOurTeamProps {
    data: TPageableResponse<TGetOurTeamResponse>
}


export default function DashboardOurTeam(props: IDashboardOurTeamProps) {
    return (
        <div className='p-5'>
            <OurTeamHeader />
            <OurTeamList data={props.data} />
        </div>
    )
}
