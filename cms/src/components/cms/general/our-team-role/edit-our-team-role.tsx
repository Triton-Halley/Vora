import React from 'react'
import { TGetRoleResponse } from '@/services/api/ourteamrole-api'
import OurTeamRoleForm from './our-team-form/our-team-role-form'

export interface IEditOurTeamRoleProps {
    data?: TGetRoleResponse
}

export default function EditOurTeamRole(props?: IEditOurTeamRoleProps) {
    return (
        <div className='w-full flex justify-center'>
            <div className='w-10/12 mt-5'>
                <OurTeamRoleForm data={props?.data} />
            </div>
        </div>
    )

}
