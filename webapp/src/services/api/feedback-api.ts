import { API_DOMAIN, API_FOLDER, apiNamespace } from "@/config/application";
import { TPageableResponse, TResponseWithMessage } from "@/@types/type";
import { apiCall } from "@/lib/myFetch";


export type TCreateFeedbackRequest = {
    firstname: string,
    lastname: string;
    phone: string;
    email?: string;
    message: string;
    attachment_id: number;
}

export async function create_feedback_request({ feedback }: { feedback: TCreateFeedbackRequest }) {
    const url = `${API_DOMAIN}${API_FOLDER}/${apiNamespace.public_interface}/feedback/create`
    return await apiCall<TResponseWithMessage>(url, {
        method: "POST",
        data: feedback
    })
}