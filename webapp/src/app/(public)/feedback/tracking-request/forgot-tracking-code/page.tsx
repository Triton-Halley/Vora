import ForgotFeedbackTrackingCode from '@/components/feedback/forgot-tracking-code'
import { notFound } from 'next/navigation'
import React from 'react'

export default function ForgotFeedbackTrackingCodePage() {
    notFound()
    return (
        <div>
            <ForgotFeedbackTrackingCode />
        </div>
    )
}
