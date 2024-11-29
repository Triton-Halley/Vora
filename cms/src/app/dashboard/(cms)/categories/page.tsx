import DashboardCategories from '@/components/cms/categories/dashboard-categories'
import { get_all } from '@/services/api/category-api';
import { cookies } from 'next/headers';
import React from 'react'

export interface ICategoriesPageProps {
    params: {};
    searchParams: { p: number, l: number }
}

export default async function CategoriesPage(props: ICategoriesPageProps) {
    const token = cookies().get("token")
    const page = props.searchParams.p;
    const length = props.searchParams.l;

    try {
        const categories = await get_all({
            length: length,
            page: page,
            options: {
                headers: {
                    Cookie: `token=${token?.value}`
                }
            }
        });
        return (
            <div>
                <DashboardCategories data={categories} />
            </div>
        )
    } catch (error) {
        console.log(error)
        throw new Error("errr", { cause: error })
    }

}
