"use client"
import { create_faq, delete_faq, get_all_faq, get_one_faq, move_faq_to_trash, restore_faq_from_trash, update_faq } from "@/services/api/faq-api";
import { keepPreviousData, useMutation, useQuery } from "@tanstack/react-query";


export function useCreateFaqMutation() {
    return useMutation({
        mutationKey: ["create-faq"],
        mutationFn: create_faq
    })
}

export function useGetAllFaqQuery({ page }: {
    page?: number
}) {
    return useQuery({
        queryKey: ["get-all-faqs"],
        queryFn: () => get_all_faq({ page: page }),
        placeholderData: keepPreviousData
    })
}

export function useGetFaqByIdQuery({ faq_id }: { faq_id: number }) {
    return useQuery({
        queryKey: ["get-faq-by-id"],
        queryFn: () => get_one_faq({ faq_id })
    })
}

export function useUpdateFaqMutation() {
    return useMutation({
        mutationKey: ["update-faq"],
        mutationFn: update_faq
    })
}

export function useMoveFaqToTrashMutation() {
    return useMutation({
        mutationKey: ["move-faq-to-trash"],
        mutationFn: move_faq_to_trash
    })
}

export function useRestoreFaqFromTrashMutation() {
    return useMutation({
        mutationKey: ["restore-faq-from-trash"],
        mutationFn: restore_faq_from_trash
    })
}

export function useDeleteFaqMutation() {
    return useMutation({
        mutationKey: ["delete-faq"],
        mutationFn: delete_faq
    })
}