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

import { Input } from "@/components/ui/input"

import { zodResolver } from "@hookform/resolvers/zod"
import { Button } from '@/components/ui/button';
import { useScopedI18n } from '@/lib/i18n/client';
import { Textarea } from '@/components/ui/textarea';
import { useCreateCategoryMutation, useUpdateCategoryByIdMutation } from '@/hooks/api-hooks/useCategories';
import { usePathname } from 'next/navigation';
import { TGetCategoryResponse } from '@/services/api/category-api';
import { useRouter } from 'next/navigation'
import { toast } from 'sonner'
import { dashboardLogoSize, dashboardPagesURL } from '@/config/application';

const formSchema = z.object({
    name: z.string(),
    description: z.string().min(1),
})

export type FormValues = z.infer<typeof formSchema>;

export interface ICategoryFormProps {
    data?: TGetCategoryResponse
}

export default function CategoryForm(props?: ICategoryFormProps) {
    const scopeT = useScopedI18n("dashboard");
    const isEditing = usePathname().includes("edit")
    const { mutateAsync: create_category } = useCreateCategoryMutation()
    const { mutateAsync: update_category } = useUpdateCategoryByIdMutation();

    const defaultValues: FormValues = useMemo(() => ({
        description: props?.data?.description ?? "",
        name: props?.data?.name ?? ""
    }), [props?.data])

    const form = useForm<FormValues>({
        resolver: zodResolver(formSchema),
        defaultValues
    })
    const router = useRouter();
    async function onSubmit(values: FormValues) {
        if (!isEditing) {
            create_category({
                name: values.name,
                description: values.description
            }, {
                onError(error) {
                    toast.error(error.message)
                },
                onSuccess() {
                    toast.success(scopeT("messages.category.created.successfully"))
                    router.push(dashboardPagesURL.categories)
                },
            })

        } else if (isEditing && props?.data) {
            update_category({
                category_id: props.data.id,
                category: {
                    description: values.description,
                    name: values.name
                }
            }, {
                onError(error, variables, context) {
                    toast.error(error.message)
                },
                onSuccess() {
                    toast.success(scopeT("messages.category.updated.successfully"))
                    router.push(dashboardPagesURL.categories)
                },
            })
        }
    }
    return (
        <div>
            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className='w-full'>
                    <div className='flex flex-col items-center gap-3'>
                        <FormField control={form.control} name='name' render={({ field }) => (
                            <FormItem className='w-full'>
                                <FormLabel>{scopeT("category.form.labels.name")}</FormLabel>
                                <FormControl>
                                    <Input placeholder={scopeT("category.form.labels.name")} {...field} className='rounded-full py-5 px-2 bg-white' />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}>
                        </FormField>
                        <FormField control={form.control} name='description' render={({ field }) => (
                            <FormItem className='w-full'>
                                <FormLabel>{scopeT("category.form.labels.description")}</FormLabel>
                                <FormControl>
                                    <Textarea
                                        placeholder={scopeT("category.form.placeholders.description")}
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
