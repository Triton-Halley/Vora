import { API_DOMAIN, API_FOLDER, apiNamespace } from "@/config/application";
import { TGetAttachmentResponse } from "./attachment-api";
import { apiCall } from "@/lib/myFetch";
import { TPageableResponse } from "@/@types/type";
import { AxiosRequestConfig } from "axios";


export type TGetOurTeamResponse = {
    id: string;
    name: string;
    attachment: TGetAttachmentResponse;
    role: {
        id: string;
        name: string;
        update_date: number;
        create_date: number;
    };
    description: string;
    created_date: number;
    updated_date: number;
}

export type TCreateProfileRequest = {
    name: string;
    role_id: string;
    description?: string;
    attachment_id?: number;
}

export type TGetProfilesPerpageRequest = {
    page?: number;
    length?: number;
    options?: AxiosRequestConfig
}

export type TGetProfileByIDRequest = {
    id: string;
    options?: AxiosRequestConfig
}
export type TUpdateProfileRequest = {
    id: string;
    profile: {
        name?: string;
        role_id?: string;
        description?: string;
        attachment_id?: number;
    }

}
export async function create_profile(param: TCreateProfileRequest) {
    const url = `${API_DOMAIN}${API_FOLDER}/${apiNamespace.staff}/our-team/create`
    return await apiCall<TGetOurTeamResponse>(url, {
        method: "POST",
        data: param
    })
}

export async function get_All(param?: TGetProfilesPerpageRequest) {
    const search_params = new URLSearchParams();
    if (param?.page) search_params.append("page", param.page.toString());
    if (param?.length) search_params.append("length", param.length.toString());
    const url = `${API_DOMAIN}${API_FOLDER}/${apiNamespace.staff}/our-team/get_all${search_params.size > 0 ? `?${search_params.toString()}` : ""}`
    return await apiCall<TPageableResponse<TGetOurTeamResponse>>(url, {
        method: "GET",
        ...param?.options
    })
}

export async function get_one(param: TGetProfileByIDRequest) {
    const search_params = new URLSearchParams();
    if (param.id) search_params.append("id", param.id.toString());
    const url = `${API_DOMAIN}${API_FOLDER}/${apiNamespace.staff}/our-team/get_one${search_params.size > 0 ? `?${search_params.toString()}` : ""}`
    return await apiCall<TGetOurTeamResponse>(url, {
        method: "GET",
        ...param?.options
    })
}

export async function update_profile(param: TUpdateProfileRequest) {
    const search_params = new URLSearchParams();
    if (param.id) search_params.append("id", param.id.toString());
    const url = `${API_DOMAIN}${API_FOLDER}/${apiNamespace.staff}/our-team/update${search_params.size > 0 ? `?${search_params.toString()}` : ""}`
    return await apiCall<TGetOurTeamResponse>(url, {
        method: "PUT",
        data: param.profile
    })
}

export async function move_profile_to_trash(param: TGetProfileByIDRequest) {
    const search_params = new URLSearchParams();
    if (param.id) search_params.append("id", param.id.toString());
    const url = `${API_DOMAIN}${API_FOLDER}/${apiNamespace.staff}/our-team/move_to_trash${search_params.size > 0 ? `?${search_params.toString()}` : ""}`
    return await apiCall<TGetOurTeamResponse>(url, {
        method: "PUT"
    })
}

export async function restore_profile_from_trash(param: TGetProfileByIDRequest) {
    const search_params = new URLSearchParams();
    if (param.id) search_params.append("id", param.id.toString());
    const url = `${API_DOMAIN}${API_FOLDER}/${apiNamespace.staff}/our-team/restore_from_trash${search_params.size > 0 ? `?${search_params.toString()}` : ""}`
    return await apiCall<TGetOurTeamResponse>(url, {
        method: "PUT"
    })
}

export async function delete_profile_from_trash(param: TGetProfileByIDRequest) {
    const search_params = new URLSearchParams();
    if (param.id) search_params.append("id", param.id.toString());
    const url = `${API_DOMAIN}${API_FOLDER}/${apiNamespace.staff}/our-team/delete${search_params.size > 0 ? `?${search_params.toString()}` : ""}`
    return await apiCall<TGetOurTeamResponse>(url, {
        method: "DELETE"
    })
}
