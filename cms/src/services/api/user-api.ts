import { TPageableResponse } from "@/@types/type";
import { API_DOMAIN, API_FOLDER, apiNamespace } from "@/config/application";
import { apiCall, apiCall_axiosResponse } from "@/lib/myFetch";
import { Safe } from "@/lib/stafe";
import { AxiosResponse } from "axios";


export type TUserResponse = {
    id: number;
    name: string;
    email: string;
    role: string;
    status: number;
    update_date: number;
    created_date: number
}

export type TSigninRequest = {
    email: string;
    password: string;
}

export type TSignupRequest = {
    name: string;
    password: string;
    email: string;
    role: string;
    status: number;
}

export type TUpdateUserRequest = {
    name?: string;
    email?: string;
    role?: string;
    status?: number;
}
export type TSigninResponse = {
    jwtToken: string;
    username: string;
    role: string;
}
export async function sign_in({ credentials }: { credentials: TSigninRequest }) {

    const url = `${API_DOMAIN}${API_FOLDER}/${apiNamespace.public_interface}/auth/signin`;

    const response = await apiCall<TSigninResponse>(url, {
        method: "POST",
        data: credentials
    })
    localStorage.setItem("token", `Bearer ${response.jwtToken}`)

}


export async function sign_up({ new_user }: { new_user: TSignupRequest }) {
    const url = `${API_DOMAIN}${API_FOLDER} / ${apiNamespace.staff} / auth / signup`;
    return await apiCall(url, {
        method: "POST",
        data: new_user
    })
}

export async function get_all_users({ page }: { page: number }): Promise<TPageableResponse<TUserResponse>> {
    const query_string = new URLSearchParams();
    if (page) query_string.append("page", page.toString())
    const url = `${API_DOMAIN}${API_FOLDER}/${apiNamespace.staff}/users/get-all?${query_string.toString()}`;
    return await apiCall<TPageableResponse<TUserResponse>>(url, {
        method: "GET"
    });
}

export async function get_one_user({ user_id }: { user_id: number }) {
    const query_string = new URLSearchParams();
    if (user_id) query_string.append("user_id", user_id.toString());
    const url = `${API_DOMAIN}${API_FOLDER} / ${apiNamespace.staff} / users / get - one ? ${query_string.toString()}`;
    return await apiCall<TUserResponse>(url, {
        method: "GET"
    });
}

export async function update_user({ user_id, user }: { user_id: number, user: TUpdateUserRequest }): Promise<TUserResponse> {
    const query_string = new URLSearchParams();
    if (user_id) query_string.append("user_id", user_id.toString());
    const url = `${API_DOMAIN}${API_FOLDER} / ${apiNamespace.staff} / users / update ? ${query_string.toString()}`;
    return await apiCall<TUserResponse>(url, {
        method: "Put",
        data: user
    });
}

export async function move_user_to_trash({ user_id }: { user_id: number }) {
    const query_string = new URLSearchParams();
    if (user_id) query_string.append("user_id", user_id.toString());
    const url = `${API_DOMAIN}${API_FOLDER} / ${apiNamespace.staff} / users / move - to - trash ? ${query_string.toString()}`;
    return await apiCall(url, {
        method: "PUT"
    })
}

export async function restore_user_from_trash({ user_id }: { user_id: number }) {
    const query_string = new URLSearchParams();
    if (user_id) query_string.append("user_id", user_id.toString());
    const url = `${API_DOMAIN}${API_FOLDER} / ${apiNamespace.staff} / users / restore - from - trash ? ${query_string.toString()}`;
    return await apiCall(url, {
        method: "PUT"
    })
}

export async function delete_user({ user_id }: { user_id: number }) {
    const query_string = new URLSearchParams();
    if (user_id) query_string.append("user_id", user_id.toString());
    const url = `${API_DOMAIN}${API_FOLDER} / ${apiNamespace.staff} / users / delete? ${query_string.toString()}`;
    return await apiCall<void>(url, {
        method: "DELETE"
    })
}