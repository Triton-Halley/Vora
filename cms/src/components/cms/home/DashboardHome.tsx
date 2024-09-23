import React from 'react'
import BasicBarChart from './charts/BasicBarChart'

export default function DashboardHome() {
    return (
        <div className='w-full h-full min-h-screen p-5'>
            <div className='w-4/12 p-5 shadow-lg rounded-lg'>
                <BasicBarChart />
            </div>
        </div>
    )
}
