import DashboardArticle from '@/components/cms/articles/DashboardArticle'
import { get_all_article } from '@/services/api/article-api';
import { cookies } from 'next/headers';
import React from 'react'

export interface IArticlePageProps {
    params: {};
    searchParams: { p: number, l: number }

}

export default async function ArticlePage(props: IArticlePageProps) {
    const token = cookies().get("token")
    const page = props.searchParams.p;
    const length = props.searchParams.l;

    try {
        const articles = await get_all_article({
            length: length,
            page: page,
            options: {
                headers: {
                    Cookie: `token=${token?.value}`
                }
            }
        });
        return (
            <div>
                <DashboardArticle data={articles} />
            </div>
        )
    } catch (error) {
        console.log(error)
        throw new Error("errr", { cause: error })
    }

}
