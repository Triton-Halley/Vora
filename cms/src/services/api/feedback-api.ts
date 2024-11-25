import { API_DOMAIN, API_FOLDER, apiNamespace } from "@/config/application";
import { TGetAttachmentResponse } from "./attachment-api";
import { apiCall } from "@/lib/myFetch";
import { IAxiosRequestConfig, TPageableResponse, TPerpageRequest, TResponseWithMessage } from "@/@types/type";
import { AxiosRequestConfig } from "axios";

export type TGetFeedbackResponse = {
    id: string;
    firstname: string;
    lastname: string;
    phone: string;
    email: string;
    message: string;
    attachment: TGetAttachmentResponse;
    status: "pending" | "approve" | "reject";
    feedback_response: string;
    created_date: number;
    updated_date: number;
}

export interface IGetFeedbackById extends IAxiosRequestConfig {
    feedback_id: string
}

export type TUpdateFeedbackStatus = {
    id: string;
    status: "pending" | "approve" | "reject";
    feedback_response: string;
}

export async function get_All(param?: TPerpageRequest) {
    const search_params = new URLSearchParams();
    if (param?.page) search_params.append("page", param.page.toString());
    if (param?.length) search_params.append("length", param.length.toString());
    const url = `${API_DOMAIN}${API_FOLDER}/${apiNamespace.staff}/feedback/get_all${search_params.size > 0 ? `?${search_params.toString()}` : ""}`
    return await apiCall<TPageableResponse<TGetFeedbackResponse>>(url, {
        method: "GET",
        ...param?.options
    })
}

export async function get_one(param: IGetFeedbackById) {
    const search_params = new URLSearchParams();
    if (param?.feedback_id) search_params.append("id", param.feedback_id);
    const url = `${API_DOMAIN}${API_FOLDER}/${apiNamespace.staff}/feedback/get_one${search_params.size > 0 ? `?${search_params.toString()}` : ""}`
    return await apiCall<TGetFeedbackResponse>(url, {
        method: "GET",
        ...param?.options
    })
}
export async function update_feedback_status(param: TUpdateFeedbackStatus) {
    const url = `${API_DOMAIN}${API_FOLDER}/${apiNamespace.staff}/feedback/update_feedback_status`
    return await apiCall<TResponseWithMessage>(url, {
        method: "PUT",
        data: { ...param }
    })
}
export async function move_feedback_to_trash(param: { feedback_id: string }) {
    const search_params = new URLSearchParams();
    if (param?.feedback_id) search_params.append("id", param.feedback_id);
    const url = `${API_DOMAIN}${API_FOLDER}/${apiNamespace.staff}/feedback/move_to_trash${search_params.size > 0 ? `?${search_params.toString()}` : ""}`
    return await apiCall<TResponseWithMessage>(url, {
        method: "PUT",
    })
}
export async function restore_feedback_from_trash(param: { feedback_id: string }) {
    const search_params = new URLSearchParams();
    if (param?.feedback_id) search_params.append("id", param.feedback_id);
    const url = `${API_DOMAIN}${API_FOLDER}/${apiNamespace.staff}/feedback/restore_from_trash${search_params.size > 0 ? `?${search_params.toString()}` : ""}`
    return await apiCall<TResponseWithMessage>(url, {
        method: "PUT",
    })
}
export async function delete_feedback(param: { feedback_id: string }) {
    const search_params = new URLSearchParams();
    if (param?.feedback_id) search_params.append("id", param.feedback_id);
    const url = `${API_DOMAIN}${API_FOLDER}/${apiNamespace.staff}/feedback/delete${search_params.size > 0 ? `?${search_params.toString()}` : ""}`
    return await apiCall<TResponseWithMessage>(url, {
        method: "PUT",
    })
}