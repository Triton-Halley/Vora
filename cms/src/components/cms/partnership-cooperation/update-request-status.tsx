import { TPCR } from '@/services/api/pcr-api'
import React from 'react'
import UpdateRequestStatusForm from './update-status-form/update-request-status-form'

export interface IUpdateRequestStatusProps {
  data: TPCR
}

export default function UpdateRequestStatus(props: IUpdateRequestStatusProps) {
  return (
    <div className='w-full flex justify-center'>
      <div className='w-10/12 mt-5'>
        <UpdateRequestStatusForm data={props.data} />
      </div>
    </div>
  )
}
