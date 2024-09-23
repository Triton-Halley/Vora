"use client"
import { zodResolver } from '@hookform/resolvers/zod'
import { useParams, usePathname, useRouter } from 'next/navigation'
import React, { useCallback, useMemo } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import MetaTagsForm from './metatags-form'
import { Button } from '@/components/ui/button'
import { useScopedI18n } from '@/lib/i18n/client'
import { addMetatags, TMetatags } from '@/lib/features/article/articleSlice'
import { useAppArticleDispatch, useAppArticleSelector } from '@/lib/hooks'

export interface IMetaTagsEditProps {
  metatags?: TMetatags
}


export const form_schema = z.object({
  description: z.string().optional(),
  robots: z.string().optional(),
  googlebot: z.string().optional(),
  google: z.string().optional(),
  google_site_verification: z.string().optional(),
  viewport: z.string().optional(),
  charset: z.string().optional(),
  rating: z.string().optional(),
  googlebot_news: z.string().optional(),

})


export type form_type = z.infer<typeof form_schema>
export default function MetaTagsEdit({ }: IMetaTagsEditProps) {
  const scopeT = useScopedI18n("dashboard");
  const path = usePathname();
  const { id } = useParams<{ id: string }>()
  const router = useRouter();
  const isEditing = path.includes("edit");
  const article_state = useAppArticleSelector(state => state.articleReducer)
  const article_dispatcher = useAppArticleDispatch();
  const defaultValues: form_type = useMemo(() => ({
    ...article_state.seo.metatags,
  }), [])


  const form = useForm<form_type>({
    resolver: zodResolver(form_schema),
    defaultValues
  })

  const onSubmit = useCallback(async (data: form_type) => {
    article_dispatcher(addMetatags(data))
    if (isEditing) {
      router.push(`/dashboard/articles/edit/${id}`)
    } else {
      router.push(`/dashboard/articles/new/`)
    }
  }, [])


  return (
    <div className='w-full h-max relative flex flex-col justify-center items-center'>
      <div className='w-10/12 my-10'>
        <MetaTagsForm form={form} onSubmit={onSubmit} />
      </div>
      <div className='my-2 flex items-center gap-2'>
        <Button type='submit' className='bg-[#15161b] text-white' onClick={form.handleSubmit((data: form_type) => {
          onSubmit(data);
        })}>{scopeT("article.edit.form.save")}</Button>
        <Button type='button' className='bg-[#15161b] text-white' onClick={() => {
          router.back()
        }}>{scopeT("article.edit.form.cancel")}</Button>
      </div>
    </div>
  )
}
