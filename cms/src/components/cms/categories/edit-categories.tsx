import React from 'react'
import CategoryForm from './categories-form/category-form'
import { TGetCategoryResponse } from '@/services/api/category-api';


export interface IEditCategoryProps {
    data?: TGetCategoryResponse
}

export default function EditCategories(props?: IEditCategoryProps) {
    return (
        <div className='w-full flex justify-center'>
            <div className='w-10/12 mt-5'>
                <CategoryForm data={props?.data} />
            </div>
        </div>
    )
}
