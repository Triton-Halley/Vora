import { AxiosRequestConfig } from "axios";

export type TUser = {
    id: number;
    name: string;
    email: string;
    role: TUserRole;
    status: TUserStatus;
    name: string;
}

export type TUserRole = "admin"
export type TUserStatus = "active" | "inActive"


export type TResponseError = {
    status: number;
    message: string;
}
export type TResponseSuccess = {
    message: string;
}

export type TPageableResponse<T = any> = {
    data: T[]
    meta: {
        page: TPageDetail
    }
}

export type TPageDetail = {
    currentPage: number;
    totalPages: number;
    totalItems: number;
    pageLength: number;
    hasNext: boolean;
    hasPrevious: boolean;
    nextPage: number | null | undefined;
    previousPage: number | null | undefined;
}

export type TResponseError = {
    message: string;
    status: number;
}

export type TResponseWithMessage = {
    message: string;
}
export type TResponseWithMessageAndData<T = unknown> = {
    message: string;
    data: T
}

export type TDefaultResponse<T = unknown> = {
    data: T
}

export type TPerpageRequest = {
    page?: number;
    length?: number;
    options?: AxiosRequestConfig
}

export interface IAxiosRequestConfig {
    options?: AxiosRequestConfig
}