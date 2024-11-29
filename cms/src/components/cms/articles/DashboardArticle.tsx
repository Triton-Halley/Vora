import React from 'react'
import ArticleHeader from './ArticleHeader'
import ArticleList from './article-list'
import { TPageableResponse } from '@/@types/type'
import { TGetArticleResponse } from '@/services/api/article-api'

export interface IDashboardArticleProps {
    data: TPageableResponse<TGetArticleResponse>
}

export default function DashboardArticle({ data }: IDashboardArticleProps) {
    return (
        <div className='p-5'>
            <ArticleHeader />
            <ArticleList data={data} />
        </div>
    )
}
