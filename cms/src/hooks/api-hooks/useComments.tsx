import { delete_comment, get_all_comments, move_comment_to_trash, restore_comment_from_trash, update_comment } from "@/services/api/comment-api";
import { keepPreviousData, useMutation, useQuery } from "@tanstack/react-query";


export function useGetAllCommentsQuery({ page }: { page?: number }) {
    return useQuery({
        queryKey: ["get_all_comments_per_page"],
        queryFn: () => get_all_comments({ page }),
        placeholderData: keepPreviousData
    })
}

export function useUpdateCommentMutation() {
    return useMutation({
        mutationKey: ["update_comment"],
        mutationFn: update_comment
    })
}

export function useMoveCommentToTrashMutation() {
    return useMutation({
        mutationKey: ["move_comment_to_trash"],
        mutationFn: move_comment_to_trash
    })
}

export function useRestoreCommentsFromTrashMutation() {
    return useMutation({
        mutationKey: ["restore_comment_from_trash"],
        mutationFn: restore_comment_from_trash
    })
}

export function useDeleteCommentsMutation() {
    return useMutation({
        mutationKey: ["delete_comment"],
        mutationFn: delete_comment
    })
}