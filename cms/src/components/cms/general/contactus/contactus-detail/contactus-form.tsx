"use client"
import { useScopedI18n } from '@/lib/i18n/client';
import { TGetContactusResponse } from '@/services/api/contactus-api'
import { zodResolver } from '@hookform/resolvers/zod';
import React, { useMemo } from 'react'
import { useForm } from 'react-hook-form';
import { z } from 'zod';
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
import Link from 'next/link';
import { dashboardPagesURL } from '@/config/application';

export interface IContactusFormProps {
    data: TGetContactusResponse
}



const formSchema = z.object({
    id: z.string(),
    name: z.string(),
    phoneNumber: z.string(),
    email: z.string(),
    subject: z.string(),
    message: z.string(),
    created_date: z.number(),
    updated_date: z.number(),
})

export type FormValues = z.infer<typeof formSchema>;



export default function ContactusForm(props: IContactusFormProps) {
    const scopeT = useScopedI18n("dashboard");
    const defaultValues: FormValues = useMemo(() => ({
        ...props.data
    }), [props.data])
    const form = useForm<FormValues>({
        resolver: zodResolver(formSchema),
        defaultValues
    })
    return (
        <div>
            <div className="w-full flex justify-end items-center">
                <Link href={dashboardPagesURL.contactUs} className='bg-slate-900 text-white h-9 px-4 py-2 rounded-md'>{scopeT("partnership.header.back")}</Link>
            </div>
            <Form {...form}>
                <form className='w-full'>
                    <div className='flex flex-col items-center gap-3'>
                        <FormField control={form.control} disabled name='name' render={({ field }) => (
                            <FormItem className='w-full'>
                                <FormLabel>{scopeT("contactus.table.header.name")}</FormLabel>
                                <FormControl>
                                    <Input placeholder={scopeT("contactus.table.header.name")} {...field} className='rounded-full py-5 px-2 bg-white' />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}>
                        </FormField>
                        <FormField control={form.control} disabled name='email' render={({ field }) => (
                            <FormItem className='w-full'>
                                <FormLabel>{scopeT("contactus.table.header.email")}</FormLabel>
                                <FormControl>
                                    <Input placeholder={scopeT("contactus.table.header.email")} {...field} className='rounded-full py-5 px-2 bg-white' />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}>
                        </FormField>
                        <FormField control={form.control} disabled name='phoneNumber' render={({ field }) => (
                            <FormItem className='w-full'>
                                <FormLabel>{scopeT("contactus.table.header.phoneNumber")}</FormLabel>
                                <FormControl>
                                    <Input placeholder={scopeT("contactus.table.header.phoneNumber")} {...field} className='rounded-full py-5 px-2 bg-white' />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}>
                        </FormField>
                        <FormField control={form.control} disabled name='subject' render={({ field }) => (
                            <FormItem className='w-full'>
                                <FormLabel>{scopeT("contactus.table.header.subject")}</FormLabel>
                                <FormControl>
                                    <Input placeholder={scopeT("contactus.table.header.subject")} {...field} className='rounded-full py-5 px-2 bg-white' />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}>
                        </FormField>
                        <FormField control={form.control} disabled name='message' render={({ field }) => (
                            <FormItem className='w-full'>
                                <FormLabel>{scopeT("contactus.table.header.message")}</FormLabel>
                                <FormControl>
                                    <Textarea placeholder={scopeT("contactus.table.header.message")} {...field} className='className="resize-none"' />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}>
                        </FormField>
                    </div>
                </form>
            </Form>
        </div>
    )
}
