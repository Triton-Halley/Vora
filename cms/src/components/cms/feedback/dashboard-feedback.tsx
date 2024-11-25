import { TPageableResponse } from '@/@types/type'
import { TGetFeedbackResponse } from '@/services/api/feedback-api'
import React from 'react'
import FeedbackHeader from './feedback-header'
import FeedbackList from './feedback-list'

export interface IDashboardFeedbackProps {
    data: TPageableResponse<TGetFeedbackResponse>
}

export default function DashboardFeedback({ data }: IDashboardFeedbackProps) {
    return (
        <div>
            <FeedbackHeader />
            <FeedbackList data={data} />
        </div>
    )
}
