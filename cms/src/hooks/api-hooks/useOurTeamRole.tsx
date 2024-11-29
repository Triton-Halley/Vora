import { create_role, delete_from_trash, get_all_roles, move_to_trash, restore_from_trash, update } from "@/services/api/ourteamrole-api";
import { useMutation, useQuery } from "@tanstack/react-query";

export function useGetRolesQuery() {
    return useQuery({
        queryKey: ["get_all_roles"],
        queryFn: () => get_all_roles()
    })
}

export function useCreateRoleMutation() {
    return useMutation({
        mutationKey: ["create_role"],
        mutationFn: create_role
    })
}

export function useUpdateRoleMutation() {
    return useMutation({
        mutationKey: ["update_role"],
        mutationFn: update
    })
}
export function useMoveRoleToTrashMutation() {
    return useMutation({
        mutationKey: ["move_to_trash"],
        mutationFn: move_to_trash
    })
}
export function useRestoreRoleFromTrashMutation() {
    return useMutation({
        mutationKey: ["restore_from_trash"],
        mutationFn: restore_from_trash
    })
}
export function useDeleteRoleFromTrashMutation() {
    return useMutation({
        mutationKey: ["delete_from_trash"],
        mutationFn: delete_from_trash
    })
}