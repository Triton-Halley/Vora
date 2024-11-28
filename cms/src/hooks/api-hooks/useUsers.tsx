import { delete_user, get_all_users, get_one_user, move_user_to_trash, restore_user_from_trash, sign_in, sign_up, update_user } from "@/services/api/user-api";
import { keepPreviousData, useMutation, useQuery } from "@tanstack/react-query";


export function useGetAllUsersQuery({
    page
}: {
    page: number
}) {
    return useQuery({
        queryKey: ["get-all-users"],
        queryFn: () => get_all_users({ page }),
        placeholderData: keepPreviousData
    })
}
export function useGetUserByIdQuery({
    user_id
}: {
    user_id: string
}) {
    return useQuery({
        queryKey: ["get-user-by-id"],
        queryFn: () => get_one_user({ user_id })
    })
}

export function useSigninUserMutation() {
    return useMutation({
        mutationKey: ["signin-user"],
        mutationFn: sign_in
    })
}
export function useSignupUserMutation() {
    return useMutation({
        mutationKey: ["signup-user"],
        mutationFn: sign_up
    })
}
export function useUpdateUserMutation() {
    return useMutation({
        mutationKey: ["update-user"],
        mutationFn: update_user
    })
}
export function useMoveUserToTrashMutation() {
    return useMutation({
        mutationKey: ["move-user-to-trash"],
        mutationFn: move_user_to_trash
    })
}
export function useRestoreUserFromTrashMutation() {
    return useMutation({
        mutationKey: ["restore-user-from-trash"],
        mutationFn: restore_user_from_trash
    })
}
export function useDeleteUserMutation() {
    return useMutation({
        mutationKey: ["delete-user"],
        mutationFn: delete_user
    })
}