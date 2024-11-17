import { TPageableResponse, TResponseSuccess } from "@/@types/type";
import { API_DOMAIN, API_FOLDER, apiNamespace } from "@/config/application";
import { apiCall } from "@/lib/myFetch";
import { IRequestProps } from "./pcr-api";

export type TGetContactusResponse = {
    id: string;
    name: string;
    phoneNumber: string;
    email: string;
    subject: string;
    message: string;
    created_date: number;
    updated_date: number;
}

export interface IGetAllContactus extends IRequestProps {
    page?: number,
    length?: number
}

export interface IGetContactusById extends IRequestProps {
    id: string
}

export async function get_all(param?: IGetAllContactus) {
    const query_search = new URLSearchParams();
    if (param?.page) query_search.append("page", param?.page.toString())
    if (param?.length) query_search.append("length", param?.length.toString())
    const url = `${API_DOMAIN}${API_FOLDER}/${apiNamespace.staff}/contactus/get-all${query_search.toString().length > 0 ? `?${query_search.toString()}` : ''}`;
    return await apiCall<TPageableResponse<TGetContactusResponse>>(url, {
        method: "GET",
        ...param?.options
    })
}

export async function get_one(param?: IGetContactusById) {
    const query_search = new URLSearchParams();
    if (param?.id) query_search.append("contactus_id", param.id)
    const url = `${API_DOMAIN}${API_FOLDER}/${apiNamespace.staff}/contactus/get-one${query_search.toString().length > 0 ? `?${query_search.toString()}` : ''}`;
    return await apiCall<TGetContactusResponse>(url, {
        method: "GET",
        ...param?.options
    })
}
export async function move_contactus_to_trash(contact_id: string) {
    const query_search = new URLSearchParams();
    if (contact_id) query_search.append("contact_id", contact_id)
    const url = `${API_DOMAIN}${API_FOLDER}/${apiNamespace.staff}/contactus/move-to-trash?${query_search.toString()}`;
    return await apiCall<TResponseSuccess>(url, {
        method: "PUT"
    })
}
export async function restore_contactus_form_trash(contact_id: string) {
    const query_search = new URLSearchParams();
    if (contact_id) query_search.append("contact_id", contact_id)
    const url = `${API_DOMAIN}${API_FOLDER}/${apiNamespace.staff}/contactus/restore-from-trash?${query_search.toString()}`;
    return await apiCall<TResponseSuccess>(url, {
        method: "PUT"
    })
}
export async function delete_contactus(contact_id: string) {
    const query_search = new URLSearchParams();
    if (contact_id) query_search.append("contact_id", contact_id)
    const url = `${API_DOMAIN}${API_FOLDER}/${apiNamespace.staff}/contactus/delete?${query_search.toString()}`;
    return await apiCall<TResponseSuccess>(url, {
        method: "DELETE"
    })
}

