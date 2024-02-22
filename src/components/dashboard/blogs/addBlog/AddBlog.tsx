import React from 'react'
import Editor from './Editor'
import SideBar from './SideBar'

export default function AddBlog() {
    return (
        <div className='flex p-5 w-full gap-5'>
            <div className='w-9/12'><Editor /></div>    
            <div className='w-3/12'><SideBar /></div>
        </div>
    )
}
