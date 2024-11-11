import { TPageableResponse, TPerpageRequest } from "@/@types/type";
import { API_DOMAIN, API_FOLDER, apiNamespace } from "@/config/application";
import { apiCall } from "@/lib/myFetch";
import { AxiosRequestConfig } from "axios";

export type TGetStockResponse = {
    id: string;
    stock_name: string;
    stock_value: number;
    created_date: number;
    updated_date: number;

}

export type TGetStockByIdRequest = {
    id: string;
    options?: AxiosRequestConfig
}

export type TCreateStockRequest = {
    stock_name: string;
    stock_value: number;
}

export type TUpdateStockRequest = {
    id: string;
    stock: {
        stock_name?: string;
        stock_value?: number;
    }
}

export async function create_stock(params: TCreateStockRequest) {
    const url = `${API_DOMAIN}${API_FOLDER}/${apiNamespace.staff}/stocks/create`
    return await apiCall<TGetStockResponse>(url, {
        method: "POST",
        data: params
    })
}

export async function get_all(param?: TPerpageRequest) {
    const search_params = new URLSearchParams();
    if (param?.page) search_params.append("page", param.page.toString());
    if (param?.length) search_params.append("length", param.length.toString());
    const url = `${API_DOMAIN}${API_FOLDER}/${apiNamespace.staff}/stocks/get_all${search_params.size > 0 ? `?${search_params.toString()}` : ""}`
    return await apiCall<TPageableResponse<TGetStockResponse>>(url, {
        method: "GET",
        ...param?.options
    })
}

export async function get_one(param: TGetStockByIdRequest) {
    const search_params = new URLSearchParams();
    if (param.id) search_params.append("id", param.id.toString());
    const url = `${API_DOMAIN}${API_FOLDER}/${apiNamespace.staff}/stocks/get_one${search_params.size > 0 ? `?${search_params.toString()}` : ""}`
    return await apiCall<TGetStockResponse>(url, {
        method: "GET",
        ...param.options
    })
}

export async function update_stock(param: TUpdateStockRequest) {
    const search_params = new URLSearchParams();
    if (param.id) search_params.append("id", param.id.toString());
    const url = `${API_DOMAIN}${API_FOLDER}/${apiNamespace.staff}/stocks/update${search_params.size > 0 ? `?${search_params.toString()}` : ""}`
    return await apiCall<TGetStockResponse>(url, {
        method: "PUT",
        data: param.stock
    })
}

export async function move_stock_to_trash(param: TGetStockByIdRequest) {
    const search_params = new URLSearchParams();
    if (param.id) search_params.append("id", param.id.toString());
    const url = `${API_DOMAIN}${API_FOLDER}/${apiNamespace.staff}/stocks/move_to_trash${search_params.size > 0 ? `?${search_params.toString()}` : ""}`
    return await apiCall<void>(url, {
        method: "PUT"
    })
}

export async function restore_stock_from_trash(param: TGetStockByIdRequest) {
    const search_params = new URLSearchParams();
    if (param.id) search_params.append("id", param.id.toString());
    const url = `${API_DOMAIN}${API_FOLDER}/${apiNamespace.staff}/stocks/restore_from_trash${search_params.size > 0 ? `?${search_params.toString()}` : ""}`
    return await apiCall<void>(url, {
        method: "PUT"
    })
}

export async function delete_stock_from_trash(param: TGetStockByIdRequest) {
    const search_params = new URLSearchParams();
    if (param.id) search_params.append("id", param.id.toString());
    const url = `${API_DOMAIN}${API_FOLDER}/${apiNamespace.staff}/stocks/delete${search_params.size > 0 ? `?${search_params.toString()}` : ""}`
    return await apiCall<void>(url, {
        method: "DELETE"
    })
}