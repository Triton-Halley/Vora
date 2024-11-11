import { API_DOMAIN, API_FOLDER, apiNamespace } from "@/config/application";
import { apiCall } from "@/lib/myFetch";

export type TAttachmentRequest = {
    file: File
}

export type TGetAttachmentResponse = {
    id: number;
    file_name: string;
    url: string;
    type: string;
    attribute: TImageAttribute;
    update_date: number;
    create_date: number;
}

export type TImageAttribute = {
    alt?: string;
    noIndex?: boolean;
    title?: string;
}

export async function upload_attachment({ attachment }: { attachment: TAttachmentRequest }) {
    const url = `${API_DOMAIN}${API_FOLDER}/${apiNamespace.staff}/attachments/upload`;

    const formData = new FormData();
    formData.append("file", attachment.file);

    return await apiCall<TGetAttachmentResponse>(url, {
        method: "POST",
        data: formData
    });
}


export async function get_one_attachment({ attachment_id }: { attachment_id: number }) {
    const query_string = new URLSearchParams();
    if (attachment_id) query_string.append("attachment_id", attachment_id.toString());
    const url = `${API_DOMAIN}${API_FOLDER}/${apiNamespace.staff}/attachments/get-one`;
    return await apiCall<TGetAttachmentResponse>(url, {
        method: "GET",
    })
}


export async function update_attachment_attribute({ attachment_id, attachment_attribute }: { attachment_id: number; attachment_attribute: TImageAttribute }) {
    const query_string = new URLSearchParams();
    if (attachment_id) query_string.append("attachment_id", attachment_id.toString());
    const url = `${API_DOMAIN}${API_FOLDER}/${apiNamespace.staff}/attachments/update?${query_string.toString()}`;
    return await apiCall<TGetAttachmentResponse>(url, {
        method: "PUT",
        data: attachment_attribute
    })
}

export async function delete_attachment_from_trash({ attachment_id }: { attachment_id: number }) {
    const query_string = new URLSearchParams();
    if (attachment_id) query_string.append("attachment_id", attachment_id.toString());
    const url = `${API_DOMAIN}${API_FOLDER}/${apiNamespace.staff}/attachments/delete_from_trash?${query_string.toString()}`;
    return await apiCall<void>(url, {
        method: "DELETE",
    })
}
export async function delete_attachment({ attachment_id }: { attachment_id: number }) {
    const query_string = new URLSearchParams();
    if (attachment_id) query_string.append("attachment_id", attachment_id.toString());
    const url = `${API_DOMAIN}${API_FOLDER}/${apiNamespace.staff}/attachments/delete?${query_string.toString()}`;
    return await apiCall<void>(url, {
        method: "DELETE",
    })
}

export async function move_attachment_to_trash({ attachment_id }: { attachment_id: number }) {
    const query_string = new URLSearchParams();
    if (attachment_id) query_string.append("attachment_id", attachment_id.toString());
    const url = `${API_DOMAIN}${API_FOLDER}/${apiNamespace.staff}/attachments/move-to-trash?${query_string.toString()}`;
    return await apiCall<void>(url, {
        method: "PUT",
    })
}

export async function restore_attachment_from_trash({ attachment_id }: { attachment_id: number }) {
    const query_string = new URLSearchParams();
    if (attachment_id) query_string.append("attachment_id", attachment_id.toString());
    const url = `${API_DOMAIN}${API_FOLDER}/${apiNamespace.staff}/attachments/restore-from-trash?${query_string.toString()}`;
    return await apiCall<void>(url, {
        method: "PUT",
    })
}