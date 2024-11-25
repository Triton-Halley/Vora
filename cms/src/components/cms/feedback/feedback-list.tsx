import { TPageableResponse } from '@/@types/type'
import { TGetFeedbackResponse } from '@/services/api/feedback-api'
import React from 'react'
import FeedbackTableFilter from './feedback-table-filter'
import FeedbackTable from './feedback-table'

export interface IFeedbackListProps {
    data: TPageableResponse<TGetFeedbackResponse>
}

export default function FeedbackList({ data }: IFeedbackListProps) {
    return (
        <div className='mt-10'>
            <div className='flex items-center justify-between'>
                <FeedbackTableFilter />
            </div>
            <FeedbackTable data={data} />
        </div>
    )
}
