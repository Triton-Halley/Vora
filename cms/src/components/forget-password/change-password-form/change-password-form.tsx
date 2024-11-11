"use client"
import React, { useCallback } from 'react'
import { z } from 'zod'
import {
    Form, FormControl,
    FormDescription,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form"
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useScopedI18n } from '@/lib/i18n/client';
import { useParams, useRouter } from 'next/navigation';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { PadlockIcon } from '@/config/assets/icons/svg';
import { useChangePasswordMutation } from '@/hooks/api-hooks/UseAuth';
import { toast } from 'sonner';
const formSchema = z.object({
    newPassword: z.string().min(8, "Password must have at least 8 characters"),
})

type FormValues = z.infer<typeof formSchema>;

export default function ChangePasswordForm() {
    const scopeT = useScopedI18n("dashboard.forgetpassword");
    const { mutateAsync: change_password, isPending: isChangePasswordPending } = useChangePasswordMutation()
    const router = useRouter();
    const { token } = useParams<{ token: string }>();
    const form = useForm<FormValues>({
        resolver: zodResolver(formSchema)
    })

    const onSubmit = useCallback(async (values: FormValues) => {
        await change_password({
            token,
            newPassword: values.newPassword
        }, {
            onSuccess() {
                toast.success(scopeT("messages.password_successfully_changed"));
                router.replace("/signin")
            }, onError(error) {
                toast.error(error.message);
            },
        })
    }, [])

    return (
        <div>
            <div className='w-full flex flex-col justify-center items-center gap-5'>
                <h1 className='w-full text-center font-bold text-2xl'>{scopeT("form.change_password")}</h1>
                <PadlockIcon className="text-8xl" />
            </div>
            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className='flex flex-col gap-5'>
                    <div>
                        <FormField control={form.control} name='newPassword' render={({ field }) => (
                            <FormItem>
                                <FormLabel>{scopeT("form.labels.new_password")}</FormLabel>
                                <FormControl>
                                    <Input placeholder={scopeT("form.labels.new_password")} type='password' {...field} />
                                </FormControl>
                                <FormMessage className='text-red-500' />
                            </FormItem>
                        )}>

                        </FormField>
                    </div>
                    <div className='w-full flex justify-center'>
                        <Button className='bg-slate-900 text-white w-10/12' type='submit'>{scopeT("form.change_password")}</Button>
                    </div>
                </form>
            </Form>
        </div>
    )
}
