import React from 'react'
import FaqForm from './our-team-form/our-team-form'
import { TFaqResponse } from '@/services/api/faq-api'
import { TGetOurTeamResponse } from '@/services/api/ourteam-api'
import OurTeamForm from './our-team-form/our-team-form'


export interface IEditOurTeamProps {
    data?: TGetOurTeamResponse
}

export default function EditOurTeam(props?: IEditOurTeamProps) {
    return (
        <div className='w-full flex justify-center'>
            <div className='w-10/12 mt-5'>
                <OurTeamForm data={props?.data} />
            </div>
        </div>
    )
}
