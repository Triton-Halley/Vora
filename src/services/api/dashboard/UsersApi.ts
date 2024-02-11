import axios, { AxiosRequestConfig, AxiosResponse } from "axios"

export default class UserApi {
    private constructor() {

    }

    public static async getAllUser<T>(requestOption?: AxiosRequestConfig): Promise<AxiosResponse<T>> {
        return axios.get("/api/user/get-all-user", requestOption)
    }
}