"use client";

import { TPageDetail } from "@/@types/type";
import fa from "@/config/locales/fa";
import { create_category, get_all, get_one, move_to_trash, TUpdateCategoryRequest, update } from "@/services/api/category-api";
import { keepPreviousData, useInfiniteQuery, useMutation, useQuery } from "@tanstack/react-query";



export function useCreateCategoryMutation() {
    return useMutation({
        mutationKey: ["create-category"],
        mutationFn: create_category
    })
}
// export function useGetAllCategoryPerPage(pageParam?: number) {
//     return useQuery({
//         queryKey: ["get-categories-per-page", pageParam],
//         queryFn: () => get_all({ pageParam: pageParam }),
//         placeholderData: keepPreviousData
//     })
// }
// export function useGetAllCategoryInfinite({
//     page = 0
// }: {
//     page?: number
// }) {
//     return useInfiniteQuery({
//         queryKey: ["get-categories-infinite", page],
//         queryFn: ({ pageParam }) => get_all({ pageParam }),
//         initialPageParam: 0,
//         getNextPageParam: (lastPage) => lastPage.meta.page.hasNext ? lastPage.meta.page.nextPage : null
//     })
// }


// export function useGetCategoryById(category_id: number) {
//     return useQuery(
//         {
//             queryKey: ["get-category-by-id", category_id],
//             queryFn: () => get_one(category_id),
//         }
//     )
// }

export function useUpdateCategoryByIdMutation() {
    return useMutation({
        mutationKey: ["update-category"],
        mutationFn: update
    })
}

export function useMoveToTrashCategoryByIdMutation() {
    return useMutation({
        mutationKey: ["update-category"],
        mutationFn: move_to_trash
    })
}

