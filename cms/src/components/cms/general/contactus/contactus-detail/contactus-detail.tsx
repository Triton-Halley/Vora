import { TGetContactusResponse } from '@/services/api/contactus-api'
import React from 'react'
import ContactusForm from './contactus-form'

export interface IContactusDetailProps {
    data: TGetContactusResponse
}

export default function ContactusDetail(props: IContactusDetailProps

) {
    return (
        <div className='w-full flex justify-center'>
            <div className='w-10/12 mt-5'>
                <ContactusForm data={props.data} />
            </div>
        </div>
    )
}
