import { create_article, delete_article, get_all_article, get_one_article, move_article_to_trash, restore_article_from_trash, update_article } from "@/services/api/article-api";
import { keepPreviousData, useMutation, useQuery } from "@tanstack/react-query";


export function useCreateArticle() {
    return useMutation({
        mutationKey: ["create_article"],
        mutationFn: create_article
    })
}

// export function useGetAllArticle({
//     page
// }: { page?: number }) {
//     return useQuery({
//         queryKey: ["get_all_article", page],
//         queryFn: () => get_all_article({ page }),
//         placeholderData: keepPreviousData
//     })
// }

// export function useGetArticleById({
//     article_id
// }: { article_id: number }) {
//     return useQuery({
//         queryKey: ["get_one_article", article_id],
//         queryFn: () => get_one_article({ article_id })
//     })
// }

export function useUpdateArticle() {
    return useMutation({
        mutationKey: ["update_article"],
        mutationFn: update_article
    })
}

export function useMoveArticleToTrashByIdMutation() {
    return useMutation({
        mutationKey: ["move_article_to_trash"],
        mutationFn: move_article_to_trash
    })
}

export function useRestoreArticleFromTrashByIdMutation() {
    return useMutation({
        mutationKey: ["restore_article_from_trash"],
        mutationFn: restore_article_from_trash
    })
}

export function useDeleteArticleByIdMutation() {
    return useMutation({
        mutationKey: ["delete_article"],
        mutationFn: delete_article
    })
}


