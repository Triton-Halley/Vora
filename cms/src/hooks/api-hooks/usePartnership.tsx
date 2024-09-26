import { delete_pcr, move_pcr_to_trash, restore_pcr_from_trash, update_pcr } from '@/services/api/pcr-api'
import { useMutation } from '@tanstack/react-query'

export function useUpdatePartnershipMutation() {
    return useMutation({
        mutationKey: ["update_pcr"],
        mutationFn: update_pcr
    })
}
export function useMovePartnershipToTrashByIdMutation() {
    return useMutation({
        mutationKey: ["move_pcr_to_trash"],
        mutationFn: move_pcr_to_trash
    })
}
export function useRestorePartnershipFromTrashByIdMutation() {
    return useMutation({
        mutationKey: ["restore_pcr_from_trash"],
        mutationFn: restore_pcr_from_trash
    })
}
export function useDeletePartnershipByIdMutation() {
    return useMutation({
        mutationKey: ["delete_pcr"],
        mutationFn: delete_pcr
    })
}
