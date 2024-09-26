import { TPageableResponse } from '@/@types/type'
import { TPCR } from '@/services/api/pcr-api'
import React from 'react'
import PartnershipCooperationHeader from './partnership-cooperation-header'
import PartnershipCooperationList from './partnership-cooperation-list'

export interface IDashboardPartnershipCooperationProps {
    data: TPageableResponse<TPCR>
}

export default function DashboardPartnershipCooperation(props: IDashboardPartnershipCooperationProps) {
    return (
        <div className='p-5'>
            <PartnershipCooperationHeader />
            <PartnershipCooperationList data={props.data} />
        </div>
    )
}
