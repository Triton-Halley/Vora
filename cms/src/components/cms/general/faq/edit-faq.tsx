import React from 'react'
import FaqForm from './faq-form/faq-form'
import { TFaqResponse } from '@/services/api/faq-api'

export default function EditFaq({ faqData }: { faqData?: TFaqResponse }) {
    return (
        <div className='w-full flex justify-center'>
            <div className='w-10/12 mt-5'>
                <FaqForm faqData={faqData} />
            </div>
        </div>
    )
}
