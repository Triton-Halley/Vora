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
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { IoIosArrowBack } from "react-icons/io";

import { zodResolver } from "@hookform/resolvers/zod"
import { Button } from '@/components/ui/button';
import { useScopedI18n } from '@/lib/i18n/client';
import { Textarea } from '@/components/ui/textarea';
import { TUser } from '@/@types/type';
import { usePathname, useRouter } from 'next/navigation';
import { useSignupUserMutation, useUpdateUserMutation } from '@/hooks/api-hooks/useUsers';
import { toast } from 'sonner';
import { TUserResponse } from '@/services/api/user-api';
import { dashboardPagesURL } from '@/config/application';

const formSchema = z.object({
    name: z.string(),
    role: z.string(),
    status: z.string(),
    email: z.string().email(),
    password: z.string().optional()
})

export type FormValues = z.infer<typeof formSchema>;


export default function UserForm({ userData }: { userData?: TUserResponse }) {
    const scopeT = useScopedI18n("dashboard");
    const isEditing = usePathname().includes("edit");
    const { mutateAsync: create_user } = useSignupUserMutation();
    const { mutateAsync: update_user } = useUpdateUserMutation();
    const router = useRouter();
    const defaultValues: FormValues = useMemo(() => ({
        email: userData?.email ?? "",
        name: userData?.name ?? "",
        role: userData?.role ?? "",
        status: userData?.status.toString() ?? ""
    }), [userData])

    const form = useForm<FormValues>({
        resolver: zodResolver(formSchema),
        defaultValues
    })


    async function onSubmit(values: FormValues) {

        if (isEditing && userData) {
            var obj =
                update_user({
                    user_id: userData.id,
                    user: {
                        email: values.email,
                        name: values.name,
                        role: values.role,
                        status: +values.status
                    }
                },
                    {
                        onSuccess() {
                            toast.success(scopeT("messages.user_successfully_updated"))
                            router.push(dashboardPagesURL.users);
                        },
                        onError(error) {
                            toast.error(error.message)

                        },
                    })
        } else {
            if (values.password) {
                await create_user({
                    new_user: {
                        ...values,
                        password: values.password,
                        status: +values.status
                    }
                },
                    {
                        onSuccess() {
                            toast.success(scopeT("messages.user_successfully_created"))
                            router.push(dashboardPagesURL.users);
                        },
                        onError(error) {
                            toast.error(error.message)

                        },
                    })
            }
        }
    }




    return (
        <div>
            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className='w-full flex flex-col gap-2'>
                    <div className='flex items-center gap-3'>
                        <FormField control={form.control} name='name' render={({ field }) => (
                            <FormItem className='w-full'>
                                <FormLabel>{scopeT("user.form.labels.name")}</FormLabel>
                                <FormControl>
                                    <Input placeholder={scopeT("user.form.labels.name")} {...field} className='rounded-full py-5 px-2 bg-white' />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}>
                        </FormField>
                        <FormField control={form.control} name='email' render={({ field }) => (
                            <FormItem className='w-full'>
                                <FormLabel>{scopeT("user.form.labels.email")}</FormLabel>
                                <FormControl>
                                    <Input type="email" placeholder={scopeT("user.form.labels.email")} {...field} className='rounded-full py-5 px-2 bg-white' />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}>
                        </FormField>
                    </div>
                    <div className='flex items-center gap-3'>
                        <FormField control={form.control} name='role' render={({ field }) => (
                            <FormItem className='w-full'>
                                <FormLabel>{scopeT("user.form.labels.role")}</FormLabel>
                                <FormControl>
                                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                                        <SelectTrigger className='rounded-full'>
                                            <SelectValue placeholder={scopeT("user.form.labels.role")} />
                                        </SelectTrigger>
                                        <SelectContent className='bg-white rounded-2xl'>
                                            <SelectItem value="admin">{scopeT("general.admin")}</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}>
                        </FormField>
                        <FormField control={form.control} name='status' render={({ field }) => (
                            <FormItem className='w-full'>
                                <FormLabel>{scopeT("user.form.labels.status")}</FormLabel>
                                <FormControl>
                                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                                        <SelectTrigger className='rounded-full'>
                                            <SelectValue placeholder={scopeT("user.form.labels.status")} />
                                        </SelectTrigger>
                                        <SelectContent className='bg-white rounded-2xl'>
                                            <SelectItem value="1">{scopeT("general.active")}</SelectItem>
                                            <SelectItem value="0">{scopeT("general.inActive")}</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}>
                        </FormField>
                    </div>
                    {!isEditing && <div>
                        <FormField control={form.control} name='password' render={({ field }) => (
                            <FormItem className='w-full'>
                                <FormLabel>{scopeT("user.form.labels.password")}</FormLabel>
                                <FormControl>
                                    <Input type="password" placeholder={scopeT("user.form.labels.password")} {...field} className='rounded-full py-5 px-2 bg-white' required />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}>
                        </FormField>
                    </div>}
                    <div className='mt-2'>
                        <Button variant={"default"} className='bg-[#15161b] text-white' type='submit'>{scopeT("general.submit")}</Button>
                    </div>
                </form>
            </Form>

        </div>
    )
}
