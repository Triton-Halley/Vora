import EditStocks from '@/components/cms/general/stocks/edit-stocks';
import { get_one } from '@/services/api/stock-api';
import { cookies } from 'next/headers';
import React from 'react'

export interface IEditStockPageProps {
    params: {
        id: string
    }
}

export default async function EditStockPage(props: IEditStockPageProps) {
    const id = props.params.id;
    try {
        const token = cookies().get("token")
        const stock = await get_one({
            id, options: {
                headers: {
                    Cookie: `token=${token?.value}`
                }
            }
        })
        return (
            <div>
                <EditStocks data={stock} />
            </div>
        )
    } catch (error) {
        throw new Error("Something Went wrong", { cause: error })
    }


}
