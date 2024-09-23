"use client"
import EditUser from '@/components/cms/users/edit-user'
import { Loading } from '@/components/ui/loading';
import { useGetUserByIdQuery } from '@/hooks/api-hooks/useUsers';
import { notFound } from 'next/navigation';
import React from 'react'


export default function EditUserPage({ params }: { params: { id: string } }) {
    const id = params.id;
    if (!id || isNaN(+id)) {
        return notFound();
    }
    const { data: user, isFetching: isFetchingUser } = useGetUserByIdQuery({ user_id: +id });
    return (
        <div>

            {isFetchingUser && <Loading />}
            {user && <EditUser userData={user} />}
        </div>
    )
}
