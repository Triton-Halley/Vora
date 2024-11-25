import DashboardFeedback from '@/components/cms/feedback/dashboard-feedback'
import { get_All } from '@/services/api/feedback-api'
import { cookies } from 'next/headers'
import React from 'react'
export interface IFeedbackPageProps {
    params: {

    },
    searchParams: {
        page?: number,
        length?: number
    }
}
export default async function FeedbackPage(props: IFeedbackPageProps) {
    const page = props?.searchParams.page
    const length = props?.searchParams.length
    try {
        const token = cookies().get("token")
        const feedbacks = await get_All({
            length, page,
            options: {
                headers: {
                    Cookie: `token=${token?.value}`
                }
            }
        })
        return <div>
            <DashboardFeedback data={feedbacks} />
        </div>

    } catch (error) {
        console.log(error)
        throw new Error("errr", { cause: error })
    }
}
