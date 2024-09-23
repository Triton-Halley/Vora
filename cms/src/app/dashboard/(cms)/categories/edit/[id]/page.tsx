"use client";
import EditCategories from '@/components/cms/categories/edit-categories'
import { Loading } from '@/components/ui/loading';
import { useGetCategoryById } from '@/hooks/api-hooks/useCategories';
import { notFound } from 'next/navigation';
import React, { useEffect } from 'react'

export default function EditCategory(param: { params: { id: string } }) {
    const { id } = param.params
    if (!id || isNaN(+id)) {
        // console.log("is Nan : ", isNaN(+param.id), "param id : ", param.id, "exact : ", param)
        return notFound();
    }
    const { data: category, isFetching, refetch } = useGetCategoryById(+id)

    useEffect(() => {
        if (!isFetching) {
            refetch()
        }
    }, [])
    return (
        <div>
            {isFetching && <Loading />}
            {category && <EditCategories categoryData={category} />}
        </div>
    )
}
