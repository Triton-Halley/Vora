"use client"
import React from 'react'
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

const formSchema = z.object({
    title: z.string(),
    category: z.string(),
})

export type FormValues = z.infer<typeof formSchema>;



export default function NewArticleForm() {
    const scopeT = useScopedI18n("dashboard");

    const form = useForm<FormValues>({
        resolver: zodResolver(formSchema),
    })

    function onSubmit(values: FormValues) {
        // Do something with the form values.
        // ✅ This will be type-safe and validated.
        console.log(values)
    }





    return (
        <div>
            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className='w-full'>
                    <div className='flex items-center gap-3'>
                        <FormField control={form.control} name='title' render={({ field }) => (
                            <FormItem className='w-full'>
                                <FormLabel>{scopeT("article.edit.form.labels.title")}</FormLabel>
                                <FormControl>
                                    <Input placeholder={scopeT("article.edit.form.labels.title")} {...field} className='rounded-full py-5 px-2 bg-white' />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}>
                        </FormField>
                        <FormField control={form.control} name='category' render={({ field }) => (
                            <FormItem className='w-full'>
                                <FormLabel>{scopeT("article.edit.form.labels.category")}</FormLabel>
                                <FormControl>
                                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                                        <SelectTrigger className='rounded-full'>
                                            <SelectValue placeholder={scopeT("article.edit.form.labels.category")} />
                                        </SelectTrigger>
                                        <SelectContent className='bg-white rounded-2xl'>
                                            <SelectItem value="none">None</SelectItem>
                                            <SelectItem value="art">Art</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}>
                        </FormField>
                    </div>
                </form>
            </Form>
            <div className='mt-2'>
                <Button variant={"default"} className='bg-[#15161b] text-white' type='submit'>{scopeT("general.submit")}</Button>
            </div>
        </div>
    )
}
