import React from 'react'
import UserList from './user-list'
import UserHeader from './users-header'


export default function DashboardUser() {
    return (
        <div className='p-5'>
            <UserHeader />
            <UserList />
        </div>
    )
}