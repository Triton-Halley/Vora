import { API_DOMAIN, API_FOLDER, apiNamespace } from "@/config/application";
import { apiCall } from "@/lib/myFetch";

export type TGetAllStocksResponse = {
    id: string;
    stock_name: string;
    stock_value: number;
    created_date: number;
    updated_date: number;
}


export async function get_all_stocks() {
    const url = `${API_DOMAIN}${API_FOLDER}/${apiNamespace.public_interface}/stocks/get_all`;
    return await apiCall<TGetAllStocksResponse[]>(url, {
        method: "GET",
    })
}