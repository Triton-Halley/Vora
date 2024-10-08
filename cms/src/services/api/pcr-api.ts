import { number } from 'zod';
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
        type: "شراکت" | "همکاری",
        firstName: string;
        lastName: string;
        fatherName: string;
        nationalId: string;
        birthdayDate: number;
        birthLocation: string;
        gender: "men" | "women";
        avatar: TGetAttachmentResponse,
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
        }[],
        request_position: {
            job_field: string;
            job_requested: string;
            description: string;
            job_type: string;
            requested_salary: string;
            plan_end: {
                plan_end_code: number,
                plan_end_date: number,
                plan_end_certificate?: TGetAttachmentResponse;
            },
            requested_shift: string;
        }[],
        requested_stock: {
            stock_type: string;
            stock_value: string;
        },
        skills: {
            computer_skill: string;
            word_skill: string;
            excel_skill: string;
            powerpoint_skill: string;
            rahkaran_sofware_skill: string;
            kasra_software_skill: string;
            didgah_software_skill: string;
            his_software_skill: string;
            other_computer_skills: string;
            english_skill: string;
            english_skill_description: string;
            english_certificate: string,
            arabic_skill: string;
            arabic_skill_description: string;
            other_language_description: string;
            dialects_accents_description: string;
            other_skills: string;
        },
        referer_persons: {
            first_name: string;
            last_name: string;
            relation: string;
            duration_of_acquaintance: string;
            type_of_acquaintance: string;
            job: string;
            workplace_name: string;
            tel: number;
        }[],
        relations?: {
            relation_one_first_name: string,
            relation_one_last_name: string,
            relation_one_type_of_relation: string,
            relation_one_job: string,
            relation_one_workspace_name: string,
            relation_one_phone: string,
            relation_two_first_name: string,
            relation_two_last_name: string,
            relation_two_type_of_relation: string,
            relation_two_job: string,
            relation_two_workspace_name: string,
            relation_two_phone: string,
        },
        personal_information: {
            marital: {
                status: string,
                partner_name: string,
                partner_education: string,
                partner_job: string,
                partner_workspace: string,
                num_of_children: number

            },
            militaryServiceStatus: string,
            fatherEducation: string,
            fatherJob: string,
            motherEducation: string,
            motherJob: string,
            residenceStatus: string,
            cityOfResidence: string,
            addressOfResidence: string,
            homeTel: string,
            durationAtCurrentResidence: string,
        },
        appearance_profile: {
            blood_type: "A+" | "A-" | "B+" | "B-" | "AB+" | "AB-" | "O+" | "O-",
            height: number,
            weight: number,
            physical_status: string,
            special_disease: string,
            surgical_history: string,
            medications: string,
        },
        courses: {
            course_title: string,
            organization_name: string,
            year_of_course: string,
            duration_of_course: string,
            description: string,
        }[]

    };
    status: "pending" | "approve" | "reject";
    phone: string;
    response_message: string;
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

export async function update_pcr_status({ pcr_id, status, response_message }: { pcr_id: string, status?: string, response_message?: string; }) {
    const search_params = new URLSearchParams();
    if (pcr_id) search_params.append("id", pcr_id);
    const url = `${API_DOMAIN}${API_FOLDER}/${apiNamespace.staff}/pcr/update_status?${search_params.toString()}`
    return await apiCall<TPCR>(url, {
        method: "PUT",
        data: {
            status,
            response_message
        }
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
