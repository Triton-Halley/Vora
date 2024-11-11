import { TPageableResponse } from '@/@types/type'
import { TGetStockResponse } from '@/services/api/stock-api'
import React from 'react'
import StocksHeader from './stocks-header'
import StocksList from './stocks-list'

export interface IDashboardStocksProps {
    data: TPageableResponse<TGetStockResponse>
}

export default function DashboardStocks(props: IDashboardStocksProps) {
    return (
        <div className='p-5'>
            <StocksHeader />
            <StocksList data={props.data} />
        </div>
    )
}
