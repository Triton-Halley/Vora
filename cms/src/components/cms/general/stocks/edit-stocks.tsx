import { TGetStockResponse } from '@/services/api/stock-api'
import React from 'react'
import StocksForm from './stocks-form/stocks-form'

export interface IEditStocksProps {
    data?: TGetStockResponse
}

export default function EditStocks(props?: IEditStocksProps) {
    return (
        <div className='w-full flex justify-center'>
            <div className='w-10/12 mt-5'>
                <StocksForm data={props?.data} />
            </div>
        </div>
    )
}
