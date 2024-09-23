"use client"
import ChangePassword from '@/components/forget-password/change-password-form/change-password';
import { Loading } from '@/components/ui/loading';
import { useCheckChangePasswordTokenQuery } from '@/hooks/api-hooks/UseAuth';
import { check_change_password_token } from '@/services/api/auth'
import { error } from 'console';
import { notFound } from 'next/navigation';
import React from 'react'

export default function page(params: { params: { token: string } }) {
    const token = params.params.token;
    if (!token) {
        return notFound();
    }
    const { status } = useCheckChangePasswordTokenQuery({ token });
    return <>
        {status === "pending" && <div><Loading /></div>}
        {status === "success" && <ChangePassword />}
        {status === "error" && <div>Something went wrong</div>}
    </>

}
