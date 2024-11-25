"use client"
import { dashboardPagesURL } from '@/config/application'
import { useScopedI18n } from '@/lib/i18n/client'
import { TGetFeedbackResponse } from '@/services/api/feedback-api'
import { zodResolver } from '@hookform/resolvers/zod'
import Link from 'next/link'
import React, { useCallback, useMemo } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import {
    Form, FormControl,
    FormDescription,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form"
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { useUpdateFeedbackStatusMutation } from '@/hooks/api-hooks/useFeedback'
import { toast } from 'sonner'
import { useRouter } from 'next/navigation'
export interface IFeedbackFormProps {
    data: TGetFeedbackResponse
}

const formSchema = z.object({
    firstname: z.string().optional(),
    lastname: z.string().optional(),
    phone: z.string().optional(),
    email: z.string().optional(),
    message: z.string().optional(),
    status: z.enum(["pending", "approve", "reject"]),
    feedback_response: z.string().optional(),
})

export type FormValues = z.infer<typeof formSchema>;


export default function FeedbackForm(props: IFeedbackFormProps) {
    const scopeT = useScopedI18n("dashboard");
    const { mutateAsync: update_status } = useUpdateFeedbackStatusMutation()
    const defaultValues: FormValues = useMemo(() => ({
        ...props.data
    }), [props.data]);
    const form = useForm<FormValues>({
        resolver: zodResolver(formSchema),
        defaultValues
    })
    const router = useRouter();
    const onSubmit = useCallback((data: FormValues) => {
        if (props.data.id) {
            update_status({
                id: props.data.id,
                status: data.status,
                feedback_response: data.feedback_response || ""
            }, {
                onError(error) {
                    toast.error(error.message)
                },
                onSuccess() {
                    toast.success(scopeT("messages.update_feedback_status_successfully"));
                    router.push(dashboardPagesURL.feedback)
                },
            })
        }
    }, [])
    return (
        <div>
            <div className="w-full flex justify-end items-center">
                <Link href={dashboardPagesURL.feedback} className='bg-slate-900 text-white h-9 px-4 py-2 rounded-md'>{scopeT("feedback.headers.back")}</Link>
            </div>
            <Form {...form}>
                <form className='w-full' onSubmit={form.handleSubmit(onSubmit)}>
                    <div className='grid grid-cols-3 items-center gap-3 my-3'>
                        <FormField control={form.control} disabled name='firstname' render={({ field }) => (
                            <FormItem className='w-full'>
                                <FormLabel>{scopeT("feedback.table.header.firstname")}</FormLabel>
                                <FormControl>
                                    <Input placeholder={scopeT("feedback.table.header.firstname")} {...field} className='rounded-full py-5 px-2 bg-white' />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}>
                        </FormField>
                        <FormField control={form.control} disabled name='lastname' render={({ field }) => (
                            <FormItem className='w-full'>
                                <FormLabel>{scopeT("feedback.table.header.lastname")}</FormLabel>
                                <FormControl>
                                    <Input placeholder={scopeT("feedback.table.header.lastname")} {...field} className='rounded-full py-5 px-2 bg-white' />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}>
                        </FormField>
                        <FormField control={form.control} disabled name='email' render={({ field }) => (
                            <FormItem className='w-full'>
                                <FormLabel>{scopeT("feedback.table.header.email")}</FormLabel>
                                <FormControl>
                                    <Input placeholder={scopeT("feedback.table.header.email")} {...field} className='rounded-full py-5 px-2 bg-white' />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}>
                        </FormField>
                        <FormField control={form.control} disabled name='phone' render={({ field }) => (
                            <FormItem className='w-full'>
                                <FormLabel>{scopeT("feedback.table.header.phone")}</FormLabel>
                                <FormControl>
                                    <Input placeholder={scopeT("feedback.table.header.phone")} {...field} className='rounded-full py-5 px-2 bg-white' />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}>
                        </FormField>
                        <FormField control={form.control} disabled name='message' render={({ field }) => (
                            <FormItem className='w-full'>
                                <FormLabel>{scopeT("feedback.table.header.message")}</FormLabel>
                                <FormControl>
                                    <Textarea placeholder={scopeT("feedback.table.header.message")} {...field} className='rounded-full py-5 px-2 bg-white resize-none' />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}>
                        </FormField>
                        <FormField control={form.control} disabled name='firstname' render={({ field }) => (
                            <FormItem className='w-full'>
                                <FormLabel>{scopeT("feedback.table.header.firstname")}</FormLabel>
                                <FormControl>
                                    <Input placeholder={scopeT("feedback.table.header.firstname")} {...field} className='rounded-full py-5 px-2 bg-white' />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}>
                        </FormField>
                    </div>
                    <div className='border-t my-3 w-full border-gray-300'></div>
                    <div>
                        <FormField control={form.control} name='status' render={({ field }) => (
                            <FormItem className='w-full'>
                                <FormLabel>{scopeT("feedback.table.header.status")}</FormLabel>
                                <FormControl>
                                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                                        <SelectTrigger className='rounded-full'>
                                            <SelectValue placeholder={scopeT("feedback.table.header.status")} />
                                        </SelectTrigger>
                                        <SelectContent className='bg-white rounded-2xl !z-[60]'>
                                            <SelectItem value={"pending"}>{scopeT("feedback.form.feedback_status.pending")}</SelectItem>
                                            <SelectItem value="approve">{scopeT("feedback.form.feedback_status.approve")}</SelectItem>
                                            <SelectItem value="reject">{scopeT("feedback.form.feedback_status.reject")}</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}>
                        </FormField>
                        <FormField control={form.control} name='feedback_response' render={({ field }) => (
                            <FormItem className='w-full'>
                                <FormLabel>{scopeT("feedback.table.header.status")}</FormLabel>
                                <FormControl>
                                    <Textarea placeholder={scopeT("feedback.table.header.status")} {...field} className='rounded-full py-5 px-2 bg-white' />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}>
                        </FormField>
                    </div>
                    <Button variant={"default"} className='bg-[#15161b] text-white my-2' type='submit'>
                        {scopeT("general.submit")}
                    </Button>
                </form>
            </Form>
        </div>
    )
}
