import React, { useCallback, useState } from 'react'
import Editor from './Editor'
import SideBar from './SideBar'
import { TBlog } from '@/@types/app/blog/Blog';

export default function AddBlog() {
    const [newBlog, setNewBlog] = useState<TBlog>({} as TBlog);
    const onChangeEditor = useCallback((data: string) => {
        setNewBlog(prev => {
            const temp = { ...prev };
            temp.body = data;
            return temp;
        })
    }, [])

    const onDraft = useCallback(() => {
        // Call Api 
    }, [])

    const onPublish = useCallback(() => {
        // Call Api
    }, [])

    return (
        <div className='flex p-5 w-full gap-5'>
            <div className='w-3/12'><SideBar blogData={newBlog} onDraft={onDraft} onPublish={onPublish} /></div>
            <div className='w-9/12'><Editor editorData={newBlog.body} onChange={onChangeEditor} /></div>
        </div>
    )
}
