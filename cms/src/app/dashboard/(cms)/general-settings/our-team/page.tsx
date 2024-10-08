import { TPageableResponse } from '@/@types/type'
import DashboardOurTeam from '@/components/cms/general/our-team/dashboard-ourteam'
import { get_All, TGetOurTeamResponse } from '@/services/api/ourteam-api'
import { cookies } from 'next/headers'
import React from 'react'

export interface IOurTeamPageProps {
  params: {

  },
  searchParams: {
    page?: number,
    length?: number
  }
}

export default async function OurTeamPage(props?: IOurTeamPageProps) {

  const page = props?.searchParams.page
  const length = props?.searchParams.length

  try {
    const token = cookies().get("token")
    const profiles = await get_All({
      page, length, options: {
        headers: {
          Cookie: `token=${token?.value}`
        }
      }
    })
    return (
      <div>
        <DashboardOurTeam data={profiles} />
      </div>
    )
  } catch (error) {
    throw new Error("Something Went wrong", { cause: error })
  }


}
