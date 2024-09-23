import { TPageableResponse, TResponseSuccess } from "@/@types/type";
import { API_DOMAIN, API_FOLDER, apiNamespace } from "@/config/application";
import { apiCall } from "@/lib/myFetch";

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

export async function get_all(page?: number, length?: number) {
    const query_search = new URLSearchParams();
    if (page) query_search.append("page", page.toString())
    if (length) query_search.append("length", length.toString())
    const url = `${API_DOMAIN}${API_FOLDER}/${apiNamespace.staff}/contactus/get-all?${query_search.toString()}`;
    console.log("url : ", url)
    return await apiCall<TPageableResponse<TGetContactusResponse>>(url, {
        method: "GET"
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

