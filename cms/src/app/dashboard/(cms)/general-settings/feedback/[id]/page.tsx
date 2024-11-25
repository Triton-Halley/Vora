import FeedbackDetail from '@/components/cms/feedback/feedback-detail/feedback-detail';
import { get_one } from '@/services/api/feedback-api';
import { cookies } from 'next/headers';
import React from 'react'

export interface IFeedbackDetailPageProps {
    params: { id: string };
    searchParams: {}
}

export default async function FeedbackDetailPage(props: IFeedbackDetailPageProps) {
    const token = cookies().get("token")

    try {
        const feedback = await get_one({
            feedback_id: props.params.id, options: {
                headers: {
                    Cookie: `token=${token?.value}`
                }
            }
        })
        return (
            <div>
                <FeedbackDetail data={feedback} />
            </div>
        )

    } catch (error) {
        throw new Error("errr", { cause: error })
    }
}
