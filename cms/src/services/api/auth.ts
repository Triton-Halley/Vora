import { TResponseWithMessage } from "@/@types/type";
import { API_DOMAIN, API_FOLDER, apiNamespace } from "@/config/application";
import { apiCall, apiCall_axiosResponse } from "@/lib/myFetch";
import { AxiosRequestConfig } from "axios";




export async function check_auth(config?: AxiosRequestConfig) {
    const url = `${API_DOMAIN}${API_FOLDER}/${apiNamespace.public_interface}/auth/check-auth`;
    return await apiCall(url, {
        method: "GET",
        ...config,
        timeout:5000
    });
}

export async function check_change_password_token({ token }: { token: string }) {
    const url = `${API_DOMAIN}${API_FOLDER}/${apiNamespace.public_interface}/auth/check-change-password-token/${token}`;
    return await apiCall_axiosResponse(url, {
        method: "GET"
    });
}

export async function forget_password({ email }: { email: string }) {
    const url = `${API_DOMAIN}${API_FOLDER}/${apiNamespace.public_interface}/auth/forget-password`;
    return await apiCall(url, {
        method: "POST",
        data: {
            email
        }
    });
}

export async function change_password({ token, newPassword }: { token: string, newPassword: string }) {
    const url = `${API_DOMAIN}${API_FOLDER}/${apiNamespace.public_interface}/auth/change-password/${token}`;
    return await apiCall(url, {
        method: "PUT",
        data: {
            password: newPassword
        }
    });
}


export async function sign_out() {
    const url = `${API_DOMAIN}${API_FOLDER}/${apiNamespace.public_interface}/auth/signout`;
    return await apiCall<TResponseWithMessage>(url, {
        method: "GET",
    });
}