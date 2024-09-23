"use client"
import { useScopedI18n } from '@/lib/i18n/client'
import React from 'react'
import ArticleList from './article-list'

export default function ArticleHeader() {
    const scopeT = useScopedI18n("dashboard")
    return (
        <>
            <h1 className='font-semibold'>{scopeT("article.header.articles")}</h1>
        </>
    )
}
