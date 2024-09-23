import React from 'react'
import CategoryList from './category-list'
import CategoryHeader from './category-header'

export default function DashboardCategories() {
    return (
        <div className='p-5'>
            <CategoryHeader />
            <CategoryList />
        </div>
    )
}
