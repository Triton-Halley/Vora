import { get_all_pcrs } from '@/services/api/pcr-api'
import React from 'react'

export interface IPartnershipCooperationPageProps {
  params: {
    page?: number,
    length?: number
  }
}

export default async function PartnershipCooperationPage(props: IPartnershipCooperationPageProps) {
  const pcrs = await get_all_pcrs({ length: props.params.length, page: props.params.page });

  return (
    <div>

    </div>
  )
}
