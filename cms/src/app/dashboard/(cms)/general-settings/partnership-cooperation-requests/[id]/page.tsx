import PartnershipDetail from '@/components/cms/partnership-cooperation/partnership-detail'
import { get_one_pcr } from '@/services/api/pcr-api'
import { cookies } from 'next/headers'
import React from 'react'

export interface IPartnershipCooperationByIdPageProps {
    params: {
        id: string,
        searchParams: {}
    }
}

export default async function PartnershipCooperationByIdPage(props: IPartnershipCooperationByIdPageProps) {
    const id = props.params.id
    try {
        const token = cookies().get("token")
        const pcr = await get_one_pcr({
            pcr_id: id,
            options: {
                headers: {
                    Cookie: `token=${token?.value}`
                }
            }
        })
        return (
            <div className='p-5' id='application-detail'>
                <h1 className='font-bold text-2xl'>Application Detail</h1>
                <PartnershipDetail data={pcr} />
            </div>
        )
    } catch (error) {
        throw new Error("errr", { cause: error })
    }
}
