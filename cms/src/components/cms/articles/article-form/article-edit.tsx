"use client"
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import ArticleForm from './article-form'
import { Button } from '@/components/ui/button'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import dynamic from 'next/dynamic'
import { LoadingState } from '@/components/ui/loading-state'
import { MyEditor } from '@/@types/plate-types'
import Link from 'next/link'
import { IoIosArrowBack } from "react-icons/io";
import { usePathname } from 'next/navigation'
import { useScopedI18n } from '@/lib/i18n/client'
import { ImageUploader } from '@/components/attachments/image-uploader'
import { Label } from '@/components/ui/label'
import { useCreateArticle, useUpdateArticle } from '@/hooks/api-hooks/useArticles'
import { toast } from 'sonner'
import { useRouter } from 'next/navigation'
import { TGetArticleResponse } from '@/services/api/article-api'
import { TGetAttachmentResponse } from '@/services/api/attachment-api'
import { useAppArticleDispatch, useAppArticleSelector } from '@/lib/hooks'
import { addMetatags, resetMetatags } from '@/lib/features/article/articleSlice'
import { dashboardPagesURL } from '@/config/application'
const PlateEditor = dynamic(
    () =>
        import("@/components/plate/plate-editor").then(
            (plate) => plate.PlateEditor,
        ),
    { loading: () => <LoadingState /> },
);

const formSchema = z.object({
    title: z.string().min(1, "Please choose a Title for Article"),
    category: z.string().min(1, "Please choose a Category for Article"),
    status: z.string().min(1, "Please Choose Status"),
    readingTime: z.number().optional(),
    summery: z.string().optional()
    // tags: z.string()
})

export type FormValues = z.infer<typeof formSchema>;

export type TArticleEditType = {
    article?: TGetArticleResponse
}

export default function ArticleEdit({ article }: TArticleEditType) {
    const scopeT = useScopedI18n("dashboard");
    const editorRef = useRef<MyEditor | null>(null)
    const [coverImage, setCoverImage] = useState<TGetAttachmentResponse | undefined>(article?.coverImage)
    const article_selector = useAppArticleSelector(state => state.articleReducer);
    const article_dispatcher = useAppArticleDispatch();
    const path = usePathname();
    const router = useRouter();
    const isEditing = path.includes("edit");
    const { mutateAsync: createArticle } = useCreateArticle()
    const { mutateAsync: updateArticle } = useUpdateArticle();

    useEffect(() => {
        if (article && article?.metatags) {
            article_dispatcher(resetMetatags())
            article_dispatcher(addMetatags(article.metatags))
        }
    }, [article])

    const defaultValues: FormValues = useMemo(() => ({
        title: article?.title ?? "",
        category: article?.category?.name ?? "",
        status: article?.status?.toString() ?? "0",
        readingTime: article?.readingTime,
        summery: article?.summery
    }), [article])

    const form = useForm<FormValues>({
        resolver: zodResolver(formSchema),
        defaultValues
    })

    const onSubmit = useCallback(async (values: FormValues) => {
        if (isEditing && article) {

            await updateArticle({
                article_id: article.id,
                article: {
                    title: values.title,
                    category: values.category,
                    content: editorRef.current?.children ?? [],
                    readingTime: values.readingTime ?? 0,
                    status: +values.status,
                    tags: "",
                    coverImage_id: coverImage?.id ?? undefined,
                    summery: values?.summery ?? "",
                    metatags: article_selector.seo.metatags ?? null
                }
            }, {
                onError(error) {
                    toast.error(error.message)
                },
                onSuccess() {
                    toast.success(scopeT("messages.article_updated_successfully"))
                    router.push(dashboardPagesURL.articles)
                },
            })

        } else {
            await createArticle({
                article: {
                    title: values.title,
                    category: values.category,
                    content: editorRef.current?.children ?? [],
                    readingTime: values.readingTime ?? 0,
                    status: +values.status,
                    tags: "",
                    coverImage_id: coverImage?.id,
                    summery: values.summery ?? "",
                    metatags: article_selector.seo.metatags ?? null
                }
            }, {
                onError(error) {
                    toast.error(error.message)
                },
                onSuccess() {
                    toast.success(scopeT("messages.article_created_successfully"))
                    router.push("/dashboard/articles")
                },
            })

        }


    }, [coverImage, article, isEditing])

    const onUploadCoverImageGetResponse = useCallback((image: TGetAttachmentResponse[]) => {
        setCoverImage(image.at(0));
    }, [])

    useEffect(() => {
        if (article) {
            form.reset({
                title: article?.title ?? "",
                category: article?.category?.name ?? "",
                status: article?.status?.toString() ?? "0",
                readingTime: article?.readingTime,
                summery: article?.summery,
            });
            if (editorRef.current) {

                editorRef.current.children = article?.content || [];
            }
            setCoverImage(article?.coverImage);
        }
    }, [article, form]);

    return (
        <div className='w-full h-max relative'>

            <div className='w-full flex items-center gap-y-10 justify-center mt-10 flex-col relative'>
                <div className='w-10/12 flex justify-between my-5'>
                    <Link href={"/dashboard/articles"} className='text-blue-500 text-sm flex items-center gap-1 hover:text-blue-700 duration-300 transition-colors'><IoIosArrowBack />{scopeT("article.edit.links.back")}</Link>
                    <Link href={`${path}/metatags`} className='text-blue-500 text-sm flex items-center gap-1 hover:text-blue-700 duration-300 transition-colors'>{scopeT("article.edit.links.meta_data_edit")}</Link>
                </div>
                <div className='w-10/12'>
                    <ArticleForm form={form} formSubmitFunction={onSubmit} />
                </div>
                <div className='w-10/12'>
                    <Label>{scopeT("article.edit.form.labels.coverImage")}</Label>
                    <ImageUploader uploaderId='article_cover_image' multiple={true} onUploadedImageIds={onUploadCoverImageGetResponse} currentImages={coverImage ? [coverImage] : []} accept={{
                        "image/*": []
                    }} />
                </div>
                <div className='w-10/12 p-2 relative'>
                    <PlateEditor editorRef={editorRef} defaultValue={article?.content} />
                </div>
                <div className='w-10/12 my-2 sticky bottom-0 z-[60] '>
                    <Button type='submit' className='bg-[#15161b] text-white' onClick={form.handleSubmit(async (data: FormValues) => {
                        await onSubmit(data);
                    })}>{scopeT("article.edit.form.save")}</Button>
                </div>
            </div>
        </div >
    )
}
