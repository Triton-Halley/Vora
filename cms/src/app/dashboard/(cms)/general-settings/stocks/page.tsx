import DashboardStocks from '@/components/cms/general/stocks/dashboard-stocks'
import { get_all } from '@/services/api/stock-api'
import { cookies } from 'next/headers'
import React from 'react'

export interface IStocksPageProps {
    params: {
    },
    searchParams: {
        page?: number,
        length?: number
    }
}
export default async function StocksPage(props?: IStocksPageProps) {
    const page = props?.searchParams.page
    const length = props?.searchParams.length
    try {
        const token = cookies().get("token")
        const stocks = await get_all({
            length,
            page,
            options: {
                headers: {
                    Cookie: `token=${token?.value}`
                }
            }
        })
        return (
            <div>
                <DashboardStocks data={stocks} />
            </div>
        )
    } catch (error) {
        throw new Error("Something Went wrong", { cause: error })
    }

}
