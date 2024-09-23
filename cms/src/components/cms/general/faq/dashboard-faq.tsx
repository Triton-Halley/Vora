import React from 'react'
import FaqHeader from './faq-header'
import FaqList from './faq-list'

export default function DashboardFaq() {
    return (
        <div className='p-5'>
            <FaqHeader />
            <FaqList />
        </div>
    )
}
