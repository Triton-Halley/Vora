"use client"
import React, { useMemo } from 'react'
import { useForm, SubmitHandler } from "react-hook-form"
import { z } from "zod";
import {
    Form, FormControl,
    FormDescription,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Button } from '@/components/ui/button';
import { useScopedI18n } from '@/lib/i18n/client';
import { Textarea } from '@/components/ui/textarea';
import { TFaqResponse } from '@/services/api/faq-api';
import { usePathname, useRouter } from 'next/navigation';
import { useCreateFaqMutation, useUpdateFaqMutation } from '@/hooks/api-hooks/useFaqs';
import { toast } from 'sonner';

const formSchema = z.object({
    question: z.string(),
    answer: z.string(),
})

export type FormValues = z.infer<typeof formSchema>;


export default function FaqForm({ faqData }: { faqData?: TFaqResponse }) {
    const scopeT = useScopedI18n("dashboard");
    const { mutateAsync: create_faq } = useCreateFaqMutation();
    const { mutateAsync: update_faq } = useUpdateFaqMutation();
    const isEditing = usePathname().includes("edit");
    const router = useRouter();
    const defaultValues: FormValues = useMemo(() => ({
        question: faqData?.question ?? "",
        answer: faqData?.answer ?? ""
    }), [faqData])

    const form = useForm<FormValues>({
        resolver: zodResolver(formSchema),
        defaultValues
    })

    function onSubmit(values: FormValues) {
        if (isEditing && faqData) {
            update_faq({
                faq_id: faqData.id,
                faq: {
                    ...values
                }
            }, {
                onSuccess() {
                    toast.success(scopeT("messages.faq_successfully_updated"))
                    router.push("/general-settings/faq");
                },
                onError(error) {
                    toast.error(error.message)
                },
            })
        } else {
            create_faq({
                faq: {
                    ...values
                }
            }, {
                onSuccess() {
                    toast.success(scopeT("messages.faq_successfully_created"))
                    router.push("/general-settings/faq");
                },
                onError(error) {
                    toast.error(error.message)
                },
            })
        }
    }

    return (
        <div>
            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className='w-full flex flex-col gap-2'>
                    <div className='flex flex-col items-center gap-3'>
                        <FormField control={form.control} name='question' render={({ field }) => (
                            <FormItem className='w-full'>
                                <FormLabel>{scopeT("faq.form.labels.question")}</FormLabel>
                                <FormControl>
                                    <Textarea
                                        placeholder={scopeT("faq.form.placeholders.question")}
                                        className="resize-none"
                                        {...field}
                                    />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}>
                        </FormField>
                        <FormField control={form.control} name='answer' render={({ field }) => (
                            <FormItem className='w-full'>
                                <FormLabel>{scopeT("faq.form.labels.answer")}</FormLabel>
                                <FormControl>
                                    <Textarea
                                        placeholder={scopeT("faq.form.placeholders.answer")}
                                        className="resize-none"
                                        {...field}
                                    />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}>
                        </FormField>
                    </div>
                    <div className='mt-2'>
                        <Button variant={"default"} className='bg-[#15161b] text-white' type='submit'>{scopeT("general.submit")}</Button>
                    </div>
                </form>
            </Form>

        </div>
    )
}
