// partnership and cooperation request API Services
import { TPageableResponse, TResponseWithMessage } from "@/@types/type";
import { API_DOMAIN, API_FOLDER, apiNamespace } from "@/config/application";
import { apiCall } from "@/lib/myFetch";
import { AxiosRequestConfig } from "axios";
import { TGetAttachmentResponse } from "./attachment-api";

export interface IRequestProps {
    options?: AxiosRequestConfig
}

export interface IGetAllPCRRequest extends IRequestProps {
    page?: number,
    length?: number
}
export interface IGetPCRRequest extends IRequestProps {
    pcr_id: string
}
export type TPCR = {
    id: string;
    application: {
        type: "partnership" | "partnership",
        firstName: string;
        lastName: string;
        fatherName: string;
        nationalId: string;
        birthdayDate: number;
        birthLocation: string;
        gender: "men" | "women";
        religion: "Islam" | "Zoroastrian" | "Klimi" | "Assyrian" | "christian" | "Jew" | "others";
        nationality: "iranian" | "foreign";
        education: {
            degree: string;
            field: string;
            university: string;
            startedYear: number;
            endYear: number;
            grade: number;
            description: string;
            certificate?: TGetAttachmentResponse
        }[],
        job_information: {
            type_insurance: string,
            military_person: boolean,
            currently_employed: boolean,
            has_insurance_history: boolean,
            retired_or_bought_out: boolean,
            current_hospital_staff: boolean,
            start_availability_date: number,
            total_year_of_insurance: number,
            previous_hospital_experience: boolean,
            willing_to_work_at_two_places: boolean
        },
        job_record: {
            company_name: string,
            position: string,
            started_year: number,
            ended_year: string,
            termination_reason: string,
            description: string,
            noWorkExperience: boolean
        }[]

    };
    create_date: number;
    update_date: number;
}

export async function get_all_pcrs(props?: IGetAllPCRRequest) {
    const search_params = new URLSearchParams();
    if (props?.page) search_params.append("page", props.page.toString())
    if (props?.length) search_params.append("length", props.length.toString())
    const url = `${API_DOMAIN}${API_FOLDER}/${apiNamespace.staff}/pcr/get_all${search_params.toString().length > 0 ? `?${search_params.toString()}` : ""}`
    return await apiCall<TPageableResponse<TPCR>>(url, {
        method: "GET",
        ...props?.options
    })
}

export async function get_one_pcr(props: IGetPCRRequest) {
    const search_params = new URLSearchParams();
    if (props.pcr_id) search_params.append("id", props.pcr_id);
    const url = `${API_DOMAIN}${API_FOLDER}/${apiNamespace.staff}/pcr/get_one?${search_params.toString()}`

    return await apiCall<TPCR>(url, {
        method: "GET",
        ...props.options
    })
}

export async function update_pcr({ pcr_id, application }: { pcr_id: string, application: object }) {
    const search_params = new URLSearchParams();
    if (pcr_id) search_params.append("id", pcr_id);
    const url = `${API_DOMAIN}${API_FOLDER}/${apiNamespace.staff}/pcr/update?${search_params.toString()}`
    return await apiCall<TPCR>(url, {
        method: "PUT",
        data: application
    })
}
export async function move_pcr_to_trash({ pcr_id }: { pcr_id: string }) {
    const search_params = new URLSearchParams();
    if (pcr_id) search_params.append("id", pcr_id);
    const url = `${API_DOMAIN}${API_FOLDER}/${apiNamespace.staff}/pcr/move_to_trash?${search_params.toString()}`
    return await apiCall<TResponseWithMessage>(url, {
        method: "PUT",
    })
}
export async function restore_pcr_from_trash({ pcr_id }: { pcr_id: string }) {
    const search_params = new URLSearchParams();
    if (pcr_id) search_params.append("id", pcr_id);
    const url = `${API_DOMAIN}${API_FOLDER}/${apiNamespace.staff}/pcr/restore_from_trash?${search_params.toString()}`
    return await apiCall<TResponseWithMessage>(url, {
        method: "PUT",
    })
}
export async function delete_pcr({ pcr_id }: { pcr_id: string }) {
    const search_params = new URLSearchParams();
    if (pcr_id) search_params.append("id", pcr_id);
    const url = `${API_DOMAIN}${API_FOLDER}/${apiNamespace.staff}/pcr/delete?${search_params.toString()}`
    return await apiCall<TResponseWithMessage>(url, {
        method: "DELETE",
    })
}
