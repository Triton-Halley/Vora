"use client"
import { ArticleStore, makeArticleStore } from '@/lib/stores'
import React, { ReactNode, useRef } from 'react'
import { Provider } from 'react-redux'

export interface IArticleLayoutProps {
    children: ReactNode
}

export default function ArticleLayout({ children }: IArticleLayoutProps) {
    const storeRef = useRef<ArticleStore>()
    if (!storeRef.current) {
        // Create the store instance the first time this renders
        storeRef.current = makeArticleStore()
    }
    return (
        <>
            <Provider store={storeRef.current}>
                {children}
            </Provider>
        </>
    )
}
