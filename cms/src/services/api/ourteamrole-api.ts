import { API_DOMAIN, API_FOLDER, apiNamespace } from "@/config/application";
import { TGetAttachmentResponse } from "./attachment-api";
import { apiCall } from "@/lib/myFetch";
import { TDefaultResponse, TPageableResponse, TResponseWithMessage, TResponseWithMessageAndData } from "@/@types/type";
import { AxiosRequestConfig } from "axios";
import { IRequestProps } from "./pcr-api";

export type TGetRoleResponse = {
    id: string;
    name: string;
    update_date: number,
    create_date: number
}



export type TCreateRole = {
    name: string;
}

export interface IGetAllRequestParams extends IRequestProps {
    page?: number,
    length?: number
}

export interface IGetOneRequestParams extends IRequestProps {
    id: string
}

export async function create_role({ data }: { data: TCreateRole }) {
    const url = `${API_DOMAIN}${API_FOLDER}/${apiNamespace.staff}/our-team-role/create`
    return await apiCall<TResponseWithMessage>(url, {
        method: "POST",
        data: data
    })
}

export async function get_all(params: IGetAllRequestParams) {
    const url_search_params = new URLSearchParams();
    if (params.page) url_search_params.append("page", params.page.toString())
    if (params.length) url_search_params.append("length", params.length.toString())
    const url = `${API_DOMAIN}${API_FOLDER}/${apiNamespace.staff}/our-team-role/get_all?${url_search_params.toString()}`
    return await apiCall<TPageableResponse<TGetRoleResponse>>(url, {
        method: "GET",
        ...params.options
    })
}
export async function get_all_roles() {
    const url = `${API_DOMAIN}${API_FOLDER}/${apiNamespace.staff}/our-team-role/get_all_roles`
    return await apiCall<TDefaultResponse<TGetRoleResponse[]>>(url, {
        method: "GET"
    })
}

export async function get_one(params: IGetOneRequestParams) {
    const url_search_params = new URLSearchParams();
    url_search_params.append("id", params.id)
    const url = `${API_DOMAIN}${API_FOLDER}/${apiNamespace.staff}/our-team-role/get_one?${url_search_params.toString()}`
    return await apiCall<TGetRoleResponse>(url, {
        method: "GET",
        ...params.options
    })
}
export async function update(params: { id: string, data: TCreateRole }) {
    const url_search_params = new URLSearchParams();
    url_search_params.append("id", params.id)
    const url = `${API_DOMAIN}${API_FOLDER}/${apiNamespace.staff}/our-team-role/update?${url_search_params.toString()}`
    return await apiCall<TResponseWithMessageAndData<TGetRoleResponse>>(url, {
        method: "PUT",
        data: params.data
    })
}
export async function move_to_trash(params: { id: string }) {
    const url_search_params = new URLSearchParams();
    url_search_params.append("id", params.id)
    const url = `${API_DOMAIN}${API_FOLDER}/${apiNamespace.staff}/our-team-role/move_to_trash?${url_search_params.toString()}`
    return await apiCall<TResponseWithMessage>(url, {
        method: "PUT",
    })
}
export async function restore_from_trash(params: { id: string }) {
    const url_search_params = new URLSearchParams();
    url_search_params.append("id", params.id)
    const url = `${API_DOMAIN}${API_FOLDER}/${apiNamespace.staff}/our-team-role/restore_from_trash?${url_search_params.toString()}`
    return await apiCall<TResponseWithMessage>(url, {
        method: "PUT",
    })
}
export async function delete_from_trash(params: { id: string }) {
    const url_search_params = new URLSearchParams();
    url_search_params.append("id", params.id)
    const url = `${API_DOMAIN}${API_FOLDER}/${apiNamespace.staff}/our-team-role/delete?${url_search_params.toString()}`
    return await apiCall<TResponseWithMessage>(url, {
        method: "DELETE",
    })
}