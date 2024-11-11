import { delete_attachment, delete_attachment_from_trash, get_one_attachment, move_attachment_to_trash, restore_attachment_from_trash, update_attachment_attribute, upload_attachment } from "@/services/api/attachment-api";
import { useMutation, useQuery } from "@tanstack/react-query";

export function useUploadAttachmentMutation() {
    return useMutation({
        mutationKey: ["upload-attachment"],
        mutationFn: upload_attachment
    })
}

export function useGetAttachmentByIdMutation({
    attachment_id
}: {
    attachment_id: number
}) {
    return useQuery({
        queryKey: ["get-attachment-by-id"],
        queryFn: () => get_one_attachment({ attachment_id })
    })
}

export function useUpdateAttachmentAttributeMutation() {
    return useMutation({
        mutationKey: ["update-attachment-attribute"],
        mutationFn: update_attachment_attribute
    })
}
export function useMoveAttachmentToTrashMutation() {
    return useMutation({
        mutationKey: ["move-attachment-to-trash"],
        mutationFn: move_attachment_to_trash
    })
}
export function useRestoreAttachmentFromTrashMutation() {
    return useMutation({
        mutationKey: ["restore-attachment-from-trash"],
        mutationFn: restore_attachment_from_trash
    })
}
export function useDeleteAttachmentFromTrashMutation() {
    return useMutation({
        mutationKey: ["delete-delete_attachment_from_trash"],
        mutationFn: delete_attachment_from_trash
    })
}

export function useDeleteAttachmentMutation() {
    return useMutation({
        mutationKey: ["delete-attachment"],
        mutationFn: delete_attachment
    })
}