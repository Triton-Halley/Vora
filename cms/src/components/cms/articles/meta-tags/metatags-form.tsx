import React from 'react'
import { UseFormReturn } from 'react-hook-form'
import { form_type } from './metatags-edit'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { useScopedI18n } from '@/lib/i18n/client'

export interface IMetaTagsFormProps {
    form: UseFormReturn<form_type>,
    onSubmit: (values: form_type) => void
}

export default function MetaTagsForm({ form, onSubmit }: IMetaTagsFormProps) {
    const scopeT = useScopedI18n("dashboard");
    return (
        <div>
            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className='w-full'>
                    <div className='flex items-center gap-3'>
                        <FormField control={form.control} name='charset' render={({ field }) => (
                            <FormItem className='w-full'>
                                <FormLabel>{scopeT("article.metatags.form.labels.charset")}</FormLabel>
                                <FormControl>
                                    <Input placeholder={scopeT("article.metatags.form.labels.charset")} {...field} className='rounded-lg py-5 px-2 bg-white' />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}>
                        </FormField>
                        <FormField control={form.control} name='description' render={({ field }) => (
                            <FormItem className='w-full'>
                                <FormLabel>{scopeT("article.metatags.form.labels.description")}</FormLabel>
                                <FormControl>
                                    <Input placeholder={scopeT("article.metatags.form.labels.description")} {...field} className='rounded-lg py-5 px-2 bg-white' />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}>
                        </FormField>
                    </div>
                    <div className='flex items-center gap-3'>
                        <FormField control={form.control} name='googlebot' render={({ field }) => (
                            <FormItem className='w-full'>
                                <FormLabel>{scopeT("article.metatags.form.labels.googlebot")}</FormLabel>
                                <FormControl>
                                    <Input placeholder={scopeT("article.metatags.form.labels.googlebot")} {...field} className='rounded-lg py-5 px-2 bg-white' />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}>
                        </FormField>
                        <FormField control={form.control} name='google' render={({ field }) => (
                            <FormItem className='w-full'>
                                <FormLabel>{scopeT("article.metatags.form.labels.google")}</FormLabel>
                                <FormControl>
                                    <Input placeholder={scopeT("article.metatags.form.labels.google")} {...field} className='rounded-lg py-5 px-2 bg-white' />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}>
                        </FormField>
                    </div>
                    <div className='flex items-center gap-3'>
                        <FormField control={form.control} name='google_site_verification' render={({ field }) => (
                            <FormItem className='w-full'>
                                <FormLabel>{scopeT("article.metatags.form.labels.google_site_verification")}</FormLabel>
                                <FormControl>
                                    <Input placeholder={scopeT("article.metatags.form.labels.google_site_verification")} {...field} className='rounded-lg py-5 px-2 bg-white' />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}>
                        </FormField>

                        <FormField control={form.control} name='viewport' render={({ field }) => (
                            <FormItem className='w-full'>
                                <FormLabel>{scopeT("article.metatags.form.labels.viewport")}</FormLabel>
                                <FormControl>
                                    <Input placeholder={scopeT("article.metatags.form.labels.viewport")} {...field} className='rounded-lg py-5 px-2 bg-white' />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}>
                        </FormField>
                    </div>
                    <div className='flex items-center gap-3'>
                        <FormField control={form.control} name='rating' render={({ field }) => (
                            <FormItem className='w-full'>
                                <FormLabel>{scopeT("article.metatags.form.labels.rating")}</FormLabel>
                                <FormControl>
                                    <Input placeholder={scopeT("article.metatags.form.labels.rating")} {...field} className='rounded-lg py-5 px-2 bg-white' />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}>
                        </FormField>
                        <FormField control={form.control} name='googlebot_news' render={({ field }) => (
                            <FormItem className='w-full'>
                                <FormLabel>{scopeT("article.metatags.form.labels.googlebot_news")}</FormLabel>
                                <FormControl>
                                    <Input placeholder={scopeT("article.metatags.form.labels.googlebot_news")} {...field} className='rounded-lg py-5 px-2 bg-white' />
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
