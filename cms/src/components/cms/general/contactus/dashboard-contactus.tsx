import { TPageableResponse } from '@/@types/type'
import { TGetContactusResponse } from '@/services/api/contactus-api'
import React from 'react'
import ContactusHeader from './contactus-header'
import ContactusList from './contactus-list'

export interface IDashboardContactusProps {
    data: TPageableResponse<TGetContactusResponse>
}

export default function DashboardContactus({ data }: IDashboardContactusProps) {
    return (
        <div className='p-5'>
            <ContactusHeader />
            <ContactusList data={data} />
        </div>
    )
}
