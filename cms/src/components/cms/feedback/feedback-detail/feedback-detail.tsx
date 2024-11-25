import { TGetFeedbackResponse } from '@/services/api/feedback-api'
import React from 'react'
import FeedbackForm from './feedback-form'

export interface IFeedbackDetailProps {
    data: TGetFeedbackResponse
}

export default function FeedbackDetail(props: IFeedbackDetailProps) {
    return (
        <div className='w-full flex justify-center'>
            <div className='w-10/12 mt-5'>
                <FeedbackForm data={props.data} />
            </div>
        </div>
    )
}
