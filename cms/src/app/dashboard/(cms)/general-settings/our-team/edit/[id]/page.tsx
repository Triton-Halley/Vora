import EditOurTeam from '@/components/cms/general/our-team/edit-our-team';
import { get_one } from '@/services/api/ourteam-api';
import { cookies } from 'next/headers';
import React from 'react'

export interface ITeamProfilePageProps {
    params: {
        id: string
    }
}

export default async function EditOurTeamProfilePage(props: ITeamProfilePageProps) {
    const id = props.params.id;

    try {
        const token = cookies().get("token")
        const profile = await get_one({
            id, options: {
                headers: {
                    Cookie: `token=${token?.value}`
                }
            }
        })
        return (
            <div>
                <EditOurTeam data={profile} />
            </div>
        )
    }
    catch (error) {
        throw new Error("Something went wrong", { cause: error })
    }

}
