import { delete_feedback, move_feedback_to_trash, restore_feedback_from_trash, update_feedback_status } from "@/services/api/feedback-api";
import { useMutation } from "@tanstack/react-query";


export function useUpdateFeedbackStatusMutation() {
    return useMutation({
        mutationKey: ["update_feedback_status"],
        mutationFn: update_feedback_status
    })
}
export function useMoveFeedbackToTrashMutation() {
    return useMutation({
        mutationKey: ["move_feedback_to_trash"],
        mutationFn: move_feedback_to_trash
    })
}
export function useRestoreFeedbackFromTrashMutation() {
    return useMutation({
        mutationKey: ["restore_feedback_from_trash"],
        mutationFn: restore_feedback_from_trash
    })
}
export function useDeleteFeedbackMutation() {
    return useMutation({
        mutationKey: ["delete_feedback"],
        mutationFn: delete_feedback
    })
}
