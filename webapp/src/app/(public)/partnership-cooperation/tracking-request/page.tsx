import TrackingRequest from '@/components/partnership-cooperation/traking-request/tracking-request'
import { PhoneIcon } from '@heroicons/react/24/outline'
import Link from 'next/link'
import React from 'react'

export default function TrackingRequestPage() {
    return (
        <div className='p-10 w-full space-y-5 flex flex-col justify-center items-center'>
            <div className='space-y-5'>
                <p className='text-center'>برای پیگیری درخواست با شماره زیر تماس بگیرید</p>
                {/* <p className='text-center font-bold text-xl bg-primary'>02122334412</p> */}
                <div>
                    <Link href={"tel:02122665412"} className='flex items-center gap-3 self-start'>
                        <div className='w-11 h-11'>
                            <PhoneIcon className='w-10 h-10 ring-1 rounded-lg shadow-sm  ring-gray-900/10  text-primary p-1 -rotate-90 ' />
                        </div>
                        <div>
                            <p className='text-text font-semibold'>شماره تلفن</p>
                            <p className='text-gray-600 rounded'>02122665412</p>
                        </div>
                    </Link>
                </div>
            </div>

            {/* <TrackingRequest /> */}
        </div>
    )
}
