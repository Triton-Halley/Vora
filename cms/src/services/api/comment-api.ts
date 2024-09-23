import { TPageableResponse } from "@/@types/type";
import { API_DOMAIN, API_FOLDER, apiNamespace } from "@/config/application";
import { apiCall } from "@/lib/myFetch";
import { number } from "zod";


export type TGetCommentsResponse = {
    id: number;
    username: string;
    email: string;
    comment: string;
    status: number;
    update_date: number;
    create_date: number;
    article?: unknown
}

export type TUpdateCommentRequest = {
    status: number;
}

export async function get_all_comments({ page }: { page?: number }) {
    const query_string = new URLSearchParams();

    if (page) query_string.append("page", page.toString());
    const url = `${API_DOMAIN}${API_FOLDER}/${apiNamespace.staff}/comments/get-all?${query_string.toString()}`
    return await apiCall<TPageableResponse<TGetCommentsResponse>>(url, {
        method: "GET"
    })
}

export async function update_comment({ comment, comment_id }: { comment_id: number, comment: TUpdateCommentRequest }) {
    const query_string = new URLSearchParams();
    if (comment_id) query_string.append("comment_id", comment_id.toString());
    const url = `${API_DOMAIN}${API_FOLDER}/${apiNamespace.staff}/comments/update?${query_string.toString()}`
    return await apiCall<TGetCommentsResponse>(url, {
        method: "PUT",
        data: comment
    })
}

export async function move_comment_to_trash({ comment_id }: { comment_id: number }) {
    const query_string = new URLSearchParams();
    if (comment_id) query_string.append("comment_id", comment_id.toString());
    const url = `${API_DOMAIN}${API_FOLDER}/${apiNamespace.staff}/comments/move-to-trash?${query_string.toString()}`
    return await apiCall<void>(url, {
        method: "PUT"
    })
}

export async function restore_comment_from_trash({ comment_id }: { comment_id: number }) {
    const query_string = new URLSearchParams();
    if (comment_id) query_string.append("comment_id", comment_id.toString());
    const url = `${API_DOMAIN}${API_FOLDER}/${apiNamespace.staff}/comments/restore-from-trash?${query_string.toString()}`
    return await apiCall<TGetCommentsResponse>(url, {
        method: "PUT"
    })
}

export async function delete_comment({ comment_id }: { comment_id: number }) {
    const query_string = new URLSearchParams();
    if (comment_id) query_string.append("comment_id", comment_id.toString());
    const url = `${API_DOMAIN}${API_FOLDER}/${apiNamespace.staff}/comments/delete?${query_string.toString()}`
    return await apiCall<void>(url, {
        method: "DELETE"
    })
}