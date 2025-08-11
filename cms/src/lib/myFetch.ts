import axios, { AxiosError, AxiosHeaders, AxiosRequestConfig, AxiosResponse } from "axios"
import { safe, Safe } from "./stafe";
import { toast } from "sonner";
import { TResponseError } from "@/@types/type";
// import { cookies } from 'next/headers';
import { redirect } from "next/navigation";
export async function myFetch<T = any>(url: string, config?: AxiosRequestConfig): Promise<AxiosResponse<T>> {
    try {
        return await axios<T>(url, { ...config, withCredentials: true, proxy: false });
    } catch (err) {
        if (err instanceof AxiosError) {
            const response = err.response?.data as TResponseError
            console.log("response : Status ", response.status)
            if (response.status === 401) {
                redirect("/signin")
            }
            throw new Error(response?.message || err.message, { cause: err.cause });
        }

        throw err;
    }

}

export function handleResponse<TData = any>(response: Safe<AxiosResponse>) {

    if (!response.success) {
        toast.error(response.error);
        throw new Error(response.error)
    }
    // handle 204 HTTP CODE
    return response.data.data as TData;
}

export async function apiCall<T = unknown>(url: string, options?: AxiosRequestConfig): Promise<T> {
    const response = await safe(myFetch(url, options));
    return handleResponse<T>(response);
}

export async function apiCall_axiosResponse(url: string, options?: AxiosRequestConfig): Promise<Safe<AxiosResponse>> {
    const response = await safe(myFetch(url, options));
    return response;
}
