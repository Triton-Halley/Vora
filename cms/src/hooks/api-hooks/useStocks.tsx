import { create_stock, delete_stock_from_trash, get_all, get_one, move_stock_to_trash, restore_stock_from_trash, update_stock } from "@/services/api/stock-api";
import { keepPreviousData, useMutation, useQuery } from "@tanstack/react-query";


export function useCreateStockMutation() {
    return useMutation({
        mutationKey: ["create_stock"],
        mutationFn: create_stock
    })
}

export function useGetAllStockPerpageQuery({ page, length }: { page?: number, length?: number }) {
    return useQuery({
        queryKey: ["get_all_stocks_perpage"],
        queryFn: () => get_all({ page, length }),
        placeholderData: keepPreviousData
    })
}

export function useGetStockByIdQuery({ id }: { id: string }) {
    return useQuery({
        queryKey: ["get_one_stocks_by_id"],
        queryFn: () => get_one({ id }),
        placeholderData: keepPreviousData
    })
}



export function useUpdateStockMutation() {
    return useMutation({
        mutationKey: ["update_stock"],
        mutationFn: update_stock
    })
}
export function useMoveStockToTrashMutation() {
    return useMutation({
        mutationKey: ["move_stock_to_trash"],
        mutationFn: move_stock_to_trash
    })
}
export function useRestoreStockFromTrashMutation() {
    return useMutation({
        mutationKey: ["restore_stock_from_trash"],
        mutationFn: restore_stock_from_trash
    })
}
export function useDeleteStockFromTrashMutation() {
    return useMutation({
        mutationKey: ["delete_stock_from_trash"],
        mutationFn:delete_stock_from_trash
    })
}