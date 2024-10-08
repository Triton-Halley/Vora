import HospitalTeam from '@/components/our-team/hospital-team'
import { get_all_team_profile_perpage } from '@/services/api/ourteam-api';
import React from 'react'

export interface IOurTeamPageProps {
    searchParams: {
        page?: number;
        length?: number;
    }
}


export default async function OurTeamPage(props?: IOurTeamPageProps) {
    const page = props?.searchParams.page;
    const length = props?.searchParams.length;

    try {
        const profiles = await get_all_team_profile_perpage({ page, length });

        return (
            <div>
                <HospitalTeam data={profiles} />
            </div>
        )
    } catch (error) {

    }

}
