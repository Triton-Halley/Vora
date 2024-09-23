import { TPageableResponse } from "@/@types/type";
import { API_DOMAIN, API_FOLDER, apiNamespace } from "@/config/application";
import { apiCall } from "@/lib/myFetch";

export type TFaqUpdateRequest = {
    question?: string;
    answer?: string;
}

export type TFaqCreateRequest = {
    question: string;
    answer: string;
}

export type TFaqResponse = {
    id: number;
    question: string;
    answer: string;
    update_date: number;
    create_date: number;
}


export async function create_faq({ faq }: { faq: TFaqCreateRequest }) {
    const url = `${API_DOMAIN}${API_FOLDER}/${apiNamespace.staff}/faq/create`
    return await apiCall<TFaqResponse>(url, {
        method: "POST",
        data: faq
    })
}

export async function get_all_faq({ page = 0 }: { page?: number }) {
    const query_string = new URLSearchParams();
    if (page) query_string.append("page", page.toString())
    const url = `${API_DOMAIN}${API_FOLDER}/${apiNamespace.staff}/faq/get-all?${query_string.toString()}`
    return await apiCall<TPageableResponse<TFaqResponse>>(url, {
        method: "GET"
    })
}

export async function get_one_faq({ faq_id }: { faq_id: number }) {
    const query_string = new URLSearchParams();
    if (faq_id) query_string.append("faq_id", faq_id.toString())
    const url = `${API_DOMAIN}${API_FOLDER}/${apiNamespace.staff}/faq/get-one?${query_string.toString()}`
    return await apiCall<TFaqResponse>(url, {
        method: "GET"
    })
}

export async function update_faq({ faq_id, faq }: { faq_id: number, faq: TFaqUpdateRequest }) {
    const query_string = new URLSearchParams();
    if (faq_id) query_string.append("faq_id", faq_id.toString())
    const url = `${API_DOMAIN}${API_FOLDER}/${apiNamespace.staff}/faq/update?${query_string.toString()}`
    return await apiCall(url, {
        method: "PUT",
        data: faq
    })
}

export async function move_faq_to_trash({ faq_id }: { faq_id: number }) {
    const query_string = new URLSearchParams();
    if (faq_id) query_string.append("faq_id", faq_id.toString())
    const url = `${API_DOMAIN}${API_FOLDER}/${apiNamespace.staff}/faq/move-to-trash?${query_string.toString()}`
    return await apiCall(url, {
        method: "PUT"
    })
}

export async function restore_faq_from_trash({ faq_id }: { faq_id: number }) {
    const query_string = new URLSearchParams();
    if (faq_id) query_string.append("faq_id", faq_id.toString())
    const url = `${API_DOMAIN}${API_FOLDER}/${apiNamespace.staff}/faq/restore-from-trash?${query_string.toString()}`
    return await apiCall(url, {
        method: "PUT"
    })
}

export async function delete_faq({ faq_id }: { faq_id: number }) {
    const query_string = new URLSearchParams();
    if (faq_id) query_string.append("faq_id", faq_id.toString())
    const url = `${API_DOMAIN}${API_FOLDER}/${apiNamespace.staff}/faq/delete?${query_string.toString()}`
    return await apiCall(url, {
        method: "DELETE"
    })
}