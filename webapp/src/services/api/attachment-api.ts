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
    const url = `${API_DOMAIN}${API_FOLDER}/${apiNamespace.public_interface}/attachments/upload`;

    const formData = new FormData();
    formData.append("file", attachment.file);

    return await apiCall<TGetAttachmentResponse>(url, {
        method: "POST",
        data: formData
    });
}

export async function delete_attachment({ attachment_id }: { attachment_id: number }) {
    const query_string = new URLSearchParams();
    if (attachment_id) query_string.append("attachment_id", attachment_id.toString());
    const url = `${API_DOMAIN}${API_FOLDER}/${apiNamespace.public_interface}/attachments/delete?${query_string.toString()}`;
    return await apiCall<void>(url, {
        method: "DELETE",
    })
}