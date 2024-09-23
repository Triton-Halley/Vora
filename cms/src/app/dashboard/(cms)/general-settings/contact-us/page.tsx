import { get_all } from '@/services/api/contactus-api'
import React from 'react'

export interface IContactusPageProps {
    params: {};
    searchParams: { p: number, l: number }
}

export default async function ContactusPage({ searchParams }: IContactusPageProps) {
    const page = searchParams.p;
    const length = searchParams.l;
    const contactus_list = await get_all(page, length);
    return (
        <div>
            page
        </div>
    )
}
