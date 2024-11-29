import ArticleEdit from '@/components/cms/articles/article-form/article-edit'
import { get_one_article } from '@/services/api/article-api';
import { cookies } from 'next/headers';

import React from 'react'

export interface IArticleEditPageProps {
    params: { id: string };
    searchParams: {}
}

export default async function ArticleEditPage(props: IArticleEditPageProps) {
    const token = cookies().get("token")

    try {
        const article = await get_one_article({
            article_id: props.params.id, options: {
                headers: {
                    Cookie: `token=${token?.value}`
                }
            }
        })
        return (
            <div>
                <ArticleEdit article={article} />
            </div>
        )
    } catch (error) {

    }


}
