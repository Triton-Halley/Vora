import UpdateRequestStatus from '@/components/cms/partnership-cooperation/update-request-status';
import { get_one_pcr } from '@/services/api/pcr-api';
import { cookies } from 'next/headers';
import React from 'react'

export interface IUpdateStatusPageProps {
    params: {
        id: string
    }
}

export default async function UpdateStatusPage(props: IUpdateStatusPageProps) {
    const id = props.params.id;

    try {
        const token = cookies().get("token")
        const application = await get_one_pcr({
            pcr_id: id, options: {
                headers: {
                    Cookie: `token=${token?.value}`
                }
            }
        })


        return (
            <div>
                <UpdateRequestStatus data={application} />
            </div>
        )
    } catch (error) {
        throw new Error("Something went Wrong", { cause: error })
    }




}
