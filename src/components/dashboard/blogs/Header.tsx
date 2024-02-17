import { Button } from '@mui/joy'
import React from 'react'
import AddIcon from '@mui/icons-material/Add';
import Link from 'next/link';

export default function Header() {
    return (
        <div className='flex items-center justify-between'>
            <h1 className='font-bold text-2xl'>لیست پست ها</h1>
            <Link href={"/dashboard/blogs/addblog"} className='bg-blue-700 text-white p-2 rounded-md hover:bg-blue-800 duration-300 transition-all'>افزودن پست <AddIcon fontSize='small' /></Link>
        </div>
    )
}
