"use client"
import ArticleEdit from '@/components/cms/articles/article-form/article-edit'
import { Loading } from '@/components/ui/loading'
import { useGetArticleById } from '@/hooks/api-hooks/useArticles'
import { notFound } from 'next/navigation'
import React, { useEffect } from 'react'

export default function page({ params }: { params: { id: string } }) {
    console.log("article id : ", params.id)
    if (isNaN(+params.id)) {
        return notFound()
    }
    const { data: article, isFetching, refetch } = useGetArticleById({ article_id: +params.id })

    useEffect(() => {
        if (!isFetching) {
            console.log("i'm in oage [id]")
            refetch()
        }
    }, [])

    return (
        <div>
            {isFetching && <Loading />}
            {article && <ArticleEdit article={article} />}
        </div>
    )
}
