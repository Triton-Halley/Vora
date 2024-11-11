"use client";
import { useScopedI18n } from '@/lib/i18n/client';
import { zodResolver } from '@hookform/resolvers/zod';
import React, { useCallback, useState } from 'react'
import { useForm } from 'react-hook-form';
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
import { Button } from '@/components/ui/button';
import { PadlockIcon, MailboxIcon } from '@/config/assets/icons/svg';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useForgetPasswordMutation } from '@/hooks/api-hooks/UseAuth';
import { Loading } from '@/components/ui/loading';

const formSchema = z.object({
    email: z.string().email()
});

export type FormValues = z.infer<typeof formSchema>;

export default function EmailForm() {
    const scopeT = useScopedI18n("dashboard.forgetpassword")
    const [isEmailSent, setIsEmailSent] = useState(false);
    const { mutateAsync: forget_password, isPending: isForgetPasswordPending } = useForgetPasswordMutation();
    const router = useRouter();
    const form = useForm<FormValues>({
        resolver: zodResolver(formSchema)
    })

    const onSubmit = useCallback(async (values: FormValues) => {
        forget_password({
            email: values.email
        }, {
            onSuccess() {
                setIsEmailSent(true)
            },
        })
    }, [])

    return (
        <div>
            {!isEmailSent ? (<>
                <div className='w-full flex flex-col justify-center items-center gap-5'>
                    <h1 className='w-full text-center font-bold text-2xl'>Forget Password</h1>
                    <p className='text-center'>{scopeT("paragraph.forgetPasswordDetail")}</p>
                    <PadlockIcon className="text-8xl" />
                </div>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className='flex flex-col gap-5'>
                        <div>
                            <FormField control={form.control} name='email' render={({ field }) => (
                                <FormItem>
                                    <FormLabel>{scopeT("form.labels.email")}</FormLabel>
                                    <FormControl>
                                        <Input placeholder={scopeT("form.labels.email")} {...field} />
                                    </FormControl>
                                    <FormMessage className='text-red-500' />
                                </FormItem>
                            )}>
                            </FormField>
                        </div>
                        <div className='w-full flex justify-center'>
                            <Button className='w-10/12 bg-slate-900 text-white' type='submit' disabled={isForgetPasswordPending}>{scopeT("form.send_email")} {isForgetPasswordPending && <Loading />}</Button>
                        </div>
                    </form>
                </Form>
                <div className='text-center mt-5'>
                    <span>{scopeT("form.Remember_your_password_?")}</span>
                    <Link className='text-blue-500' href={"/signin"}>{scopeT("form.signin")}</Link>
                </div>
            </>) : (
                <div className='flex flex-col gap-5'>
                    <div className='w-full flex flex-col justify-center items-center gap-5'>
                        <h1 className='w-full text-center font-bold text-2xl'>{scopeT("form.email_sent")}</h1>
                        <p className='text-center'>{scopeT("paragraph.emailSent")}</p>
                        <MailboxIcon className="text-8xl" />
                    </div>
                    <div className='w-full flex justify-center'>
                        <Button className='bg-slate-900 text-white' onClick={() => {
                            router.push("/signin")
                        }}>{scopeT("form.back_to_sigin")}</Button>
                    </div>
                    <div>
                        <div className='text-center mt-5'>
                            <span>{scopeT("form.email_not_received?")}</span>
                            <span className='text-blue-500' onClick={() => setIsEmailSent(false)}>{scopeT("form.resend")}</span>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}
