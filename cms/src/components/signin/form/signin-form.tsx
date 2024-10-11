"use client"
import { Button } from "@/components/ui/button";
import {
    Form, FormControl,
    FormDescription,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form"
import { Input } from '@/components/ui/input';
import { useSigninUserMutation } from "@/hooks/api-hooks/useUsers";
import { useScopedI18n } from '@/lib/i18n/client';
import { zodResolver } from '@hookform/resolvers/zod';
import Link from "next/link";
import { useRouter } from "next/navigation";
import React from 'react'
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { z } from 'zod';



const formSchema = z.object({
    email: z.string().email(),
    password: z.string(),
})

export type FormValues = z.infer<typeof formSchema>;
export default function SigninForm() {
    const scopeT = useScopedI18n("dashboard.signin");
    const router = useRouter();
    const { mutateAsync: signin } = useSigninUserMutation()
    const form = useForm<FormValues>({
        resolver: zodResolver(formSchema)
    })

    async function onSubmit(values: FormValues) {
        await signin({
            credentials: {
                ...values
            }
        }, {
            onError(error) {
                toast.error(error.message);
            },
            onSuccess(data, variables, context) {
                toast.success(scopeT("messages.signin_successfully"))
                router.push("/dashboard")
            },
        })
    }

    return (
        <div>
            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className='w-full flex flex-col gap-5'>
                    <FormField control={form.control} name='email' render={({ field }) => (
                        <FormItem className='w-full'>
                            <FormLabel>{scopeT("form.labels.email")}</FormLabel>
                            <FormControl>
                                <Input type={"email"} placeholder={scopeT("form.labels.email")} {...field} className='py-5 px-2 bg-white' />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}>
                    </FormField>
                    <FormField control={form.control} name='password' render={({ field }) => (
                        <FormItem className='w-full'>
                            <FormLabel>{scopeT("form.labels.password")}</FormLabel>
                            <FormControl>
                                <Input type={"password"} placeholder={scopeT("form.labels.password")} {...field} className=' py-5 px-2 bg-white' />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}>
                    </FormField>
                    <Button variant="destructive" className="bg-slate-900 text-white " type="submit">{scopeT("form.labels.submit")}</Button>
                </form>
            </Form>
            <div>
                <div className='text-center mt-5'>
                    <span>{scopeT("form.forget_your_password_?")}</span>
                    <Link className='text-blue-500' href={"/forget-password"}>{scopeT("form.reset_password")}</Link>
                </div>
            </div>
        </div>
    )
}
