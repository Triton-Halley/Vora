import { TPageableResponse } from '@/@types/type'
import { TGetContactusResponse } from '@/services/api/contactus-api'
import React from 'react'
import ContactusTableFilter from './contactus-table-filter'
import ContactusTable from './contactus-table'

export interface IContactusListProps {
    data: TPageableResponse<TGetContactusResponse>
}

export default function ContactusList({ data }: IContactusListProps) {
    return (
        <div className='mt-10'>
            <div className='flex items-center justify-between'>
                <ContactusTableFilter />
            </div>
            <ContactusTable data={data} />
        </div>
    )
}
