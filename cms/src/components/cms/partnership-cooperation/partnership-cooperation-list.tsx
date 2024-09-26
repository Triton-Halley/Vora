import React from 'react'
import TableFilter from './table-filter'
import PartnershipCooperationTable from './partnership-cooperation-table'
import { TPCR } from '@/services/api/pcr-api'
import { TPageableResponse } from '@/@types/type'

export interface IPartnershipCooperationListProps {
    data: TPageableResponse<TPCR>
}

export default function PartnershipCooperationList(props: IPartnershipCooperationListProps) {
    return (
        <div>
            <div className='flex items-center justify-between'>
                <TableFilter />
            </div>
            <PartnershipCooperationTable data={props.data} />
        </div>
    )
}
