import { delete_contactus, move_contactus_to_trash, restore_contactus_form_trash } from "@/services/api/contactus-api";
import { useMutation } from "@tanstack/react-query";

export function useMoveContactusToTrashMutation() {
    return useMutation({
        mutationKey: ["move_contactus_to_trash"],
        mutationFn: move_contactus_to_trash
    })
}
export function useRestoreContactusFromTrashMutation() {
    return useMutation({
        mutationKey: ["restore_contactus_form_trash"],
        mutationFn: restore_contactus_form_trash
    })
}
export function useDeleteContactusMutation() {
    return useMutation({
        mutationKey: ["delete_contactus"],
        mutationFn: delete_contactus
    })
}