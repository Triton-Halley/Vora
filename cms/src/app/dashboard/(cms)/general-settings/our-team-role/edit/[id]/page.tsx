import EditOurTeamRole from '@/components/cms/general/our-team-role/edit-our-team-role'
import { get_one } from '@/services/api/ourteamrole-api'
import { cookies } from 'next/headers'
import React from 'react'
export interface IEditOurTeamRolePageProps {
    params: {
        id: string
    }
}

export default async function EditOurTeamRolePage(props: IEditOurTeamRolePageProps) {
    try {
        const token = cookies().get("token")
        const profile = await get_one({
            id: props.params.id, options: {
                headers: {
                    Cookie: `token=${token?.value}`
                }
            }
        })
        return (
            <div>
                <EditOurTeamRole data={profile} />
            </div>
        )
    }
    catch (error) {
        throw new Error("Something went wrong", { cause: error })
    }
}
