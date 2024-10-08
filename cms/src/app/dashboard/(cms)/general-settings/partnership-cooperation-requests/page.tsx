import DashboardPartnershipCooperation from '@/components/cms/partnership-cooperation/dashboard-partnership-cooperation';
import { get_all_pcrs } from '@/services/api/pcr-api'
import { cookies } from 'next/headers';
import React from 'react'

export interface IPartnershipCooperationPageProps {
  searchParams: {
    page?: number,
    length?: number
  }
}

export default async function PartnershipCooperationPage(props: IPartnershipCooperationPageProps) {

  try {
    const token = cookies().get("token")
    const pcrs = await get_all_pcrs({
      length: props.searchParams.length,
      page: props.searchParams.page,
      options: {
        headers: {
          Cookie: `token=${token?.value}`
        }
      }
    });
    return (
      <div >
        <DashboardPartnershipCooperation data={pcrs} />
      </div>
    )
  } catch (error) {
    throw new Error("errr", { cause: error })
  }


}
