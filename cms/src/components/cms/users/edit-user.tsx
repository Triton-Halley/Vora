import React from 'react'
import UserForm from './users-form/user-form';
import { TUserResponse } from '@/services/api/user-api';



export default function EditUser({ userData }: { userData?: TUserResponse }) {
    return (
        <div className='w-full flex justify-center'>
            <div className='w-10/12 mt-5'>
                <UserForm userData={userData} />
            </div>
        </div>
    )
}
