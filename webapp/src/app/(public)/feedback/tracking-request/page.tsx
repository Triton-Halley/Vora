import TrackingFeedbackRequest from '@/components/feedback/tracking-request'
import { notFound } from 'next/navigation'
import React from 'react'

export default function TrackingFeedbackRequestPage() {
    notFound()
    return (
        <div>
            <TrackingFeedbackRequest />
        </div>
    )
}
