import React from 'react'
import DashboardCommentsHeader from './dashboard-comments-header'
import DashboardCommentsList from './dashboard-comments-list'


export default function DashboardComments() {
    return (
        <div className='p-5'>
            <DashboardCommentsHeader />
            <DashboardCommentsList />
        </div>
    )
}
