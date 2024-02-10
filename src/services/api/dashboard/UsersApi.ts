import axios, { AxiosRequestConfig } from "axios"

export default class UserApi {
    private constructor() {

    }

    public static async getAllUser(requestOption?: AxiosRequestConfig) {
        return axios.get("/api", requestOption)
    }
}