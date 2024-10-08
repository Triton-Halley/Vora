import { TPageableResponse } from "@/@types/type";
import { API_DOMAIN, API_FOLDER, apiNamespace } from "@/config/application";
import { apiCall } from "@/lib/myFetch";
import { TGetAttachmentResponse } from "./attachment-api";

export type TGetAllProfileRequest = {
    page?: number;
    length?: number;
}

export type TGetProfileResponse = {
    id: string;
    name: string;
    role: string;
    description: string;
    attachment: TGetAttachmentResponse;
    created_date: number;
    updated_date: number;
}

export async function get_all_team_profile_perpage(params?: TGetAllProfileRequest) {
    const query_string = new URLSearchParams();
    if (params?.page) query_string.append("page", params?.page.toString());
    if (params?.length) query_string.append("length", params?.length.toString());
    const url = `${API_DOMAIN}${API_FOLDER}/${apiNamespace.public_interface}/our-team/get_all?${query_string.toString()}`;
    return await apiCall<TPageableResponse<TGetProfileResponse>>(url, {
        method: "GET",
    })
}