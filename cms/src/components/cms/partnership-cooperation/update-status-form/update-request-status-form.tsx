"use client"
import { Button } from '@/components/ui/button'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { dashboardPagesURL } from '@/config/application'
import { useUpdatePartnershipStatusMutation } from '@/hooks/api-hooks/usePartnership'
import { useScopedI18n } from '@/lib/i18n/client'
import { TPCR } from '@/services/api/pcr-api'
import { zodResolver } from '@hookform/resolvers/zod'
import Link from 'next/link'
import React, { useMemo } from 'react'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'
import { z } from 'zod'

export interface IUpdateRequestStatusFormProps {
    data: TPCR
}

const formSchema = z.object({
    status: z.enum(["0", "1", "2"]).optional(),
    response_message: z.string().optional()
})

export type TUpdateRequestStatusForm = z.infer<typeof formSchema>
export default function UpdateRequestStatusForm(props: IUpdateRequestStatusFormProps) {
    const scopeT = useScopedI18n("dashboard");
    const { mutateAsync: update_status } = useUpdatePartnershipStatusMutation()
    const defaultValues: TUpdateRequestStatusForm = useMemo(() => ({
        status: props?.data.status === "approve" ? "1" : props?.data.status === "pending" ? "0" : props?.data.status === "reject" ? "2" : undefined,
        response_message: props?.data.response_message
    }), [props?.data])

    const form = useForm<TUpdateRequestStatusForm>({
        resolver: zodResolver(formSchema),
        defaultValues
    })


    function onSubmit(data: TUpdateRequestStatusForm) {
        update_status({
            pcr_id: props.data.id,
            status: data.status,
            response_message: data.response_message
        }, {
            onError(error) {
                toast.error(error.message)
            },
            onSuccess() {
                toast.success(scopeT("messages.partnership_status_updated_successfully"))
                window.location.href = "/dashboard/general-settings/partnership-cooperation-requests"
            },
        })
    }

    return (
        <div>
            <div className='w-full flex justify-end py-2'>
                <Link href={dashboardPagesURL.partnership} className='bg-slate-900 text-white h-9 px-4 py-2 rounded-md'>{scopeT("partnership.header.back")}</Link>
            </div>
            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)}>
                    <FormField control={form.control} name='status' render={({ field }) => (
                        <FormItem className='w-full'>
                            <FormLabel>{scopeT("partnership.form.headers.status")}</FormLabel>
                            <FormControl>
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                    <SelectTrigger className='rounded-full'>
                                        <SelectValue placeholder={scopeT("partnership.form.headers.status")} />
                                    </SelectTrigger>
                                    <SelectContent className='bg-white rounded-2xl !z-[60]'>
                                        <SelectItem value={"0"}>{scopeT("general.pending")}</SelectItem>
                                        <SelectItem value="1">{scopeT("general.approve")}</SelectItem>
                                        <SelectItem value="2">{scopeT("general.reject")}</SelectItem>
                                    </SelectContent>
                                </Select>
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}>
                    </FormField>
                    <FormField control={form.control} name='response_message' render={({ field }) => (
                        <FormItem className='w-full'>
                            <FormLabel>{scopeT("partnership.form.headers.response_message")}</FormLabel>
                            <FormControl>
                                <Textarea
                                    placeholder={scopeT("partnership.form.headers.response_message")}
                                    className="resize-none"
                                    {...field}
                                />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}></FormField>
                    <div className='mt-2'>
                        <Button variant={"default"} className='bg-[#15161b] text-white' type='submit'>{scopeT("general.submit")}</Button>
                    </div>
                </form>
            </Form>
        </div>
    )
}
