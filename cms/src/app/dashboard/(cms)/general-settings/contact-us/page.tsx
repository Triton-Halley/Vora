import DashboardContactus from '@/components/cms/general/contactus/dashboard-contactus';
import { get_all } from '@/services/api/contactus-api'
import { cookies } from 'next/headers';
import React from 'react'

export interface IContactusPageProps {
    params: {};
    searchParams: { p: number, l: number }
}

export default async function ContactusPage({ searchParams }: IContactusPageProps) {
    const token = cookies().get("token")
    const page = searchParams.p;
    const length = searchParams.l;

    try {
        const contactus_list = await get_all({
            length: length,
            page: page,
            options: {
                headers: {
                    Cookie: `token=${token?.value}`
                }
            }
        });
        return (
            <div>
                <DashboardContactus data={contactus_list} />
            </div>
        )
    } catch (error) {
        console.log(error)
        throw new Error("errr", { cause: error })
    }

}
