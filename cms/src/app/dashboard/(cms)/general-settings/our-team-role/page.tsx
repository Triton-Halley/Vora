import DashboardOurTeamRole from '@/components/cms/general/our-team-role/dashboard-ourteamrole'
import { get_all } from '@/services/api/ourteamrole-api'
import { cookies } from 'next/headers'
import React from 'react'

export interface IOurTeamRolePageProps {
    params: {

    },
    searchParams: {
        page?: number,
        length?: number
    }
}

export default async function OurTeamRolePage(props: IOurTeamRolePageProps) {
    const page = props?.searchParams.page
    const length = props?.searchParams.length

    try {
        const token = cookies().get("token")
        const roles = await get_all({
          page, length, options: {
            headers: {
              Cookie: `token=${token?.value}`
            }
          }
        })
        return (
          <div>
            <DashboardOurTeamRole data={roles} />
          </div>
        )
      } catch (error) {
        throw new Error("Something Went wrong", { cause: error })
      }
}
