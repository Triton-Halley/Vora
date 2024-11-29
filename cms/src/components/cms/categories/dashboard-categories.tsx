import React from 'react'
import CategoryList from './category-list'
import CategoryHeader from './category-header'
import { TPageableResponse } from '@/@types/type'
import { TGetCategoryResponse } from '@/services/api/category-api'

export interface IDashboardCategoriesProps {
    data: TPageableResponse<TGetCategoryResponse>
}

export default function DashboardCategories({ data }: IDashboardCategoriesProps) {
    return (
        <div className='p-5'>
            <CategoryHeader />
            <CategoryList data={data} />
        </div>
    )
}
