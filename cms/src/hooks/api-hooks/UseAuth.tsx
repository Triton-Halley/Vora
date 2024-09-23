import { forget_password, check_change_password_token, change_password, sign_out } from "@/services/api/auth";
import { useMutation, useQuery } from "@tanstack/react-query";


export function useForgetPasswordMutation() {
    return useMutation({
        mutationKey: ["forget-password"],
        mutationFn: forget_password
    })
}


export function useCheckChangePasswordTokenQuery({ token }: {
    token: string
}) {
    return useQuery({
        queryKey: ["check-change-password-token", token],
        queryFn: () => check_change_password_token({ token })
    })
}

export function useChangePasswordMutation() {
    return useMutation({
        mutationKey: ["change-password"],
        mutationFn: change_password
    })
}

export function useSignoutMutation() {
    return useMutation({
        mutationKey: ["signout"],
        mutationFn: sign_out
    })
}