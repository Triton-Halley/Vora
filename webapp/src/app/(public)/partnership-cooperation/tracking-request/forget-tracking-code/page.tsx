import ForgetTrackingCode from '@/components/partnership-cooperation/traking-request/forget-tracking-code/ForgetTrackingCode'
import { notFound } from 'next/navigation'
import React from 'react'

export default function ForgetTrackingCodePage() {
    notFound()
    return (
        <div className='p-10'>
            <ForgetTrackingCode />
        </div>
    )
}
