import { create_pcr_request, forgot_tracking_pcr_request_code, tracking_pcr_request } from '@/services/api/pcr-api'
import { useMutation } from '@tanstack/react-query'


export function useCreatePCR() {
    return useMutation({
        mutationKey: ["create_pcr_request"],
        mutationFn: create_pcr_request
    })
}
export function useTrackingPCR() {
    return useMutation({
        mutationKey: ["tracking_pcr_request"],
        mutationFn: tracking_pcr_request
    })
}
export function useForgotTrackingPCRCode() {
    return useMutation({
        mutationKey: ["create_pcr_request"],
        mutationFn: forgot_tracking_pcr_request_code
    })
}
