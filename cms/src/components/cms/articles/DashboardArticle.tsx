"use client"
import React from 'react'
import ArticleHeader from './ArticleHeader'
import ArticleList from './article-list'

export default function DashboardArticle() {
    return (
        <div className='p-5'>
            <ArticleHeader />
            <ArticleList />
        </div>
    )
}
