"use client"
import React, { Fragment } from 'react'
import { UseFormReturn } from "react-hook-form"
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
import { useScopedI18n } from '@/lib/i18n/client';
import { FormValues } from './article-edit';
import { useGetAllCategoryInfinite } from '@/hooks/api-hooks/useCategories'
import { Loading } from '@/components/ui/loading'
import { Textarea } from '@/components/ui/textarea'





export default function ArticleForm({ form, formSubmitFunction }: { form: UseFormReturn<FormValues>, formSubmitFunction: (values: FormValues) => void }) {
    const scopeT = useScopedI18n("dashboard");
    const { data: categories, fetchNextPage: getNextCategoryPage, hasNextPage: hasNextCategoryPage, isFetching: isCategoryFetching } = useGetAllCategoryInfinite({ page: 0 });

    return (
        <div>

            <Form {...form}>
                <form onSubmit={form.handleSubmit(formSubmitFunction)} className='w-full'>
                    <div className='flex items-center gap-3'>
                        <FormField control={form.control} name='title' render={({ field }) => (
                            <FormItem className='w-full'>
                                <FormLabel>{scopeT("article.edit.form.labels.title")}</FormLabel>
                                <FormControl>
                                    <Input placeholder={scopeT("article.edit.form.labels.title")} {...field} className='rounded-full py-5 px-2 bg-white' />
                                </FormControl>
                                <FormMessage className='text-red-600' />
                            </FormItem>
                        )}>
                        </FormField>
                        <FormField control={form.control} name='readingTime' render={({ field }) => (
                            <FormItem className='w-full'>
                                <FormLabel>{scopeT("article.edit.form.labels.readingTime")} ({scopeT("article.edit.form.minute")})</FormLabel>
                                <FormControl>
                                    <Input type='number' {...form.register("readingTime")} {...field} placeholder={scopeT("article.edit.form.labels.readingTime")}
                                        onChange={(e) => field.onChange(Number.isNaN(e.target.value) ? 0 : Number(e.target.value))} className='rounded-full py-5 px-2 bg-white' />
                                </FormControl>
                                <FormMessage className='text-red-600' />
                            </FormItem>
                        )}>
                        </FormField>
                    </div>
                    <div className='flex items-center gap-3 mt-5'>
                        <FormField control={form.control} name='status' render={({ field }) => (
                            <FormItem className='w-full'>
                                <FormLabel>{scopeT("article.edit.form.labels.status")}</FormLabel>
                                <FormControl>
                                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                                        <SelectTrigger className='rounded-full'>
                                            <SelectValue placeholder={scopeT("article.edit.form.labels.status")} />
                                        </SelectTrigger>
                                        <SelectContent className='bg-white rounded-2xl !z-[60]'>
                                            <SelectItem value={"1"}>{scopeT("article.edit.form.articleStatus.publish")}</SelectItem>
                                            <SelectItem value="0">{scopeT("article.edit.form.articleStatus.draft")}</SelectItem>
                                            <SelectItem value="2">{scopeT("article.edit.form.articleStatus.archive")}</SelectItem>
                                            <SelectItem value="3">{scopeT("article.edit.form.articleStatus.review")}</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </FormControl>
                                <FormMessage className='text-red-600' />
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
                                        <SelectContent className='bg-white rounded-2xl z-[60]'>
                                            {isCategoryFetching && <><Loading /></>}
                                            {categories && categories.pages.map((page, index) => {
                                                return <Fragment key={`cat-group-${index}`}>
                                                    {page.data.map((category) => {
                                                        return <SelectItem value={category.name}>{category.name}</SelectItem>
                                                    })}
                                                </Fragment>
                                            })}
                                            {hasNextCategoryPage && <p className='pl-8 text-gray-400 py-1 cursor-pointer' onClick={() => getNextCategoryPage()}>{scopeT("general.loadmore")}</p>}
                                        </SelectContent>
                                    </Select>
                                </FormControl>
                                <FormMessage className='text-red-600' />
                            </FormItem>
                        )}>
                        </FormField>
                    </div>
                    <div className='flex items-center gap-3 mt-5'>
                        <FormField control={form.control} name='summery' render={({ field }) => (
                            <FormItem className='w-full'>
                                <FormLabel>{scopeT("article.edit.form.labels.summery")}</FormLabel>
                                <FormControl>
                                    <Textarea
                                        placeholder={scopeT("article.edit.form.labels.summery")}
                                        className="resize-none"
                                        {...field}
                                    />
                                </FormControl>
                                <FormMessage className='text-red-600' />
                            </FormItem>
                        )}>
                        </FormField>
                    </div>
                </form>
            </Form>
        </div >
    )
}
