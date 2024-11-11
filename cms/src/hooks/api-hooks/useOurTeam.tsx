import { create_profile, delete_profile_from_trash, get_All, get_one, move_profile_to_trash, restore_profile_from_trash, update_profile } from "@/services/api/ourteam-api";
import { keepPreviousData, useMutation, useQuery } from "@tanstack/react-query";


export function useCreateProfileMutation() {
    return useMutation({
        mutationKey: ["create_profile"],
        mutationFn: create_profile
    })
}

export function useGetAllProfilesPerpageQuery({ page, length }: { page?: number, length?: number }) {
    return useQuery({
        queryKey: ["get_All_profiles_perpage"],
        queryFn: () => get_All({ page, length }),
        placeholderData: keepPreviousData
    })
}

export function useGetOneProfileByIdQuery({ id }: { id: string }) {
    return useQuery({
        queryKey: ["get_one_profiles_by_id"],
        queryFn: () => get_one({ id })
    })
}

export function useUpdateProfileMutation() {
    return useMutation({
        mutationKey: ["update_profile"],
        mutationFn: update_profile
    })
}

export function useMoveProfileToTrashMutation() {
    return useMutation({
        mutationKey: ["move_profile_to_trash"],
        mutationFn: move_profile_to_trash
    })
}
export function useRestoreProfileFromTrashMutation() {
    return useMutation({
        mutationKey: ["restore_profile_from_trash"],
        mutationFn: restore_profile_from_trash
    })
}
export function useDeleteProfileFromTrashMutation() {
    return useMutation({
        mutationKey: ["delete_profile_from_trash"],
        mutationFn: delete_profile_from_trash
    })
}

