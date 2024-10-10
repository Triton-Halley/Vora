import HospitalHistory from '@/components/history/history'
import React from 'react'

export default function HistoryPage() {
    return (
        <div className='p-5 overflow-hidden'>
            <h1 className='w-full text-center font-bold text-2xl'>تاریخچه بیمارستان المهدی </h1>
            <HospitalHistory />
        </div>
    )
}
