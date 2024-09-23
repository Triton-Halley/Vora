import React from 'react'
import CategoryForm from './categories-form/category-form'
import { TGetCategoryResponse } from '@/services/api/category-api';


export default function EditCategories({ categoryData }: { categoryData?: TGetCategoryResponse }) {
    return (
        <div className='w-full flex justify-center'>
            <div className='w-10/12 mt-5'>
                <CategoryForm categoryData={categoryData} />
            </div>
        </div>
    )
}
