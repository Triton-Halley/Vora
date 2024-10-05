import { create_feedback_request } from "@/services/api/feedback-api";
import { useMutation } from "@tanstack/react-query";

export function useCreateFeedbackRequest() {
    return useMutation({
        mutationKey: ["create_feedback_request"],
        mutationFn: create_feedback_request
    })
}