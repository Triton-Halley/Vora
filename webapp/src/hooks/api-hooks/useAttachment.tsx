import { delete_attachment, upload_attachment } from "@/services/api/attachment-api";
import { useMutation } from "@tanstack/react-query";

export function useDeleteAttachmentMutation() {
    return useMutation({
        mutationKey: ["delete-attachment"],
        mutationFn: delete_attachment
    })
}

export function useUploadAttachmentMutation() {
    return useMutation({
        mutationKey: ["upload-attachment"],
        mutationFn: upload_attachment
    })
}