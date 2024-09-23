"use client"
import EditFaq from '@/components/cms/general/faq/edit-faq'
import { Loading } from '@/components/ui/loading';
import { useGetFaqByIdQuery } from '@/hooks/api-hooks/useFaqs';
import { notFound } from 'next/navigation';
import React from 'react'

export default function EditFAQPage({ params }: { params: { id: string } }) {
    const id = params.id;
    if (!id && isNaN(+id)) {
        return notFound();
    }
    const { data: faq, isFetching: isFetchingFaq } = useGetFaqByIdQuery({ faq_id: +id });
    return (
        <div>
            {isFetchingFaq && <Loading />}
            {faq && <EditFaq faqData={faq} />}
        </div>
    )
}
