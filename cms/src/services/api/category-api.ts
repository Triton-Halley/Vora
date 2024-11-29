
import { TPageableResponse, TPageDetail } from "@/@types/type";
import { API_DOMAIN, API_FOLDER, apiNamespace } from "@/config/application";
import { apiCall } from "@/lib/myFetch";
import { TUserResponse } from "./user-api";
import { IRequestProps } from "./pcr-api";

type TCreateCategoryRequest = {
    name: string;
    description: string

}

export type TUpdateCategoryRequest = {
    name?: string;
    description?: string

}

export type TGetCategoryResponse = {
    id: string;
    name: string;
    description: string;
    update_date: number;
    created_date: number;
    user: TUserResponse
}

export interface IGetAllCategory extends IRequestProps {
    page?: number;
    length?: number;
}

export interface IGetCategoryById extends IRequestProps {
    category_id: string;
}

export async function create_category(category: TCreateCategoryRequest) {
    const url = `${API_DOMAIN}${API_FOLDER}/${apiNamespace.staff}/categories/create`;
    return await apiCall<TGetCategoryResponse>(url, {
        method: "POST",
        data: category
    });
}


export async function get_all(params: IGetAllCategory) {
    const queryString = new URLSearchParams();
    if (params.page) queryString.append("page", params.page.toString())
    if (params.length) queryString.append("length", params.length.toString())
    const url = `${API_DOMAIN}${API_FOLDER}/${apiNamespace.staff}/categories/get-all?${queryString.toString()}`;
    return await apiCall<TPageableResponse<TGetCategoryResponse>>(url, {
        method: "GET",
        ...params.options
    });
}


export async function get_one(params: IGetCategoryById) {
    const queryString = new URLSearchParams();
    if (params.category_id) queryString.append("category_id", params.category_id)
    const url = `${API_DOMAIN}${API_FOLDER}/${apiNamespace.staff}/categories/get-one?${queryString.toString()}`;
    return await apiCall<TGetCategoryResponse>(url, {
        method: "GET",
        ...params.options
    });

}


export async function update({ category, category_id }: { category_id: string, category: TUpdateCategoryRequest }) {
    const queryString = new URLSearchParams();
    if (category_id) queryString.append("category_id", category_id.toString())
    const url = `${API_DOMAIN}${API_FOLDER}/${apiNamespace.staff}/categories/update?${queryString.toString()}`;
    return await apiCall<TGetCategoryResponse>(url, {
        method: "PUT",
        data: category
    });
}


export async function move_to_trash(category_id: string) {
    const queryString = new URLSearchParams();
    if (category_id) queryString.append("category_id", category_id.toString())
    const url = `${API_DOMAIN}${API_FOLDER}/${apiNamespace.staff}/categories/move-to-trash?${queryString.toString()}`;
    return await apiCall<void>(url, {
        method: "PUT"
    });
}


export async function restore_from_trash(category_id: string) {
    const queryString = new URLSearchParams();
    if (category_id) queryString.append("category_id", category_id.toString())
    const url = `${API_DOMAIN}${API_FOLDER}/${apiNamespace.staff}/categories/restore-from-trash?${queryString.toString()}`;
    return await apiCall<TGetCategoryResponse>(url, {
        method: "PUT"
    });
}


export async function delete_category(category_id: string) {
    const queryString = new URLSearchParams();
    if (category_id) queryString.append("category_id", category_id.toString())
    const url = `${API_DOMAIN}${API_FOLDER}/${apiNamespace.staff}/categories/delete?${queryString.toString()}`;
    return await apiCall<void>(url, {
        method: "DELETE"
    });
}