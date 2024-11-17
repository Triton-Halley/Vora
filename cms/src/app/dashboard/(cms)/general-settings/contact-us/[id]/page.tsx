import ContactusDetail from '@/components/cms/general/contactus/contactus-detail/contactus-detail';
import { get_one } from '@/services/api/contactus-api';
import { cookies } from 'next/headers';
import React from 'react'

export interface IContactusPageProps {
    params: { id: string };
    searchParams: {}
}
export default async function ContactUsDetailPage(props: IContactusPageProps) {
    const token = cookies().get("token")


    try {
        const contactus = await get_one({
            id: props.params.id, options: {
                headers: {
                    Cookie: `token=${token?.value}`
                }
            }
        })
        return (
            <div>
                <ContactusDetail data={contactus} />
            </div>
        )

    } catch (error) {
        throw new Error("errr", { cause: error })
    }


}
