import { API_DOMAIN, API_FOLDER, apiNamespace } from "@/config/application";
import { TPageableResponse, TResponseWithMessage } from "@/@types/type";
import { apiCall } from "@/lib/myFetch";

export async function create_pcr_request({ application }: { application: object }) {
    const url = `${API_DOMAIN}${API_FOLDER}/${apiNamespace.public_interface}/pcr/create`
    return await apiCall<TResponseWithMessage>(url, {
        method: "POST",
        data: { application }
    })
}

export async function tracking_pcr_request({ code }: { code: string }) {

}

export async function forgot_tracking_pcr_request_code({ phone }: { phone: string }) {

}