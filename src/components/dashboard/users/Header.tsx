import { Button } from '@mui/joy'
import React from 'react'
import AddIcon from '@mui/icons-material/Add';

export default function Header() {
    return (
        <div className='flex items-center justify-between'>
            <h1 className='font-bold text-2xl'>لیست کاربران</h1>
            <Button variant='solid'>افزودن کاربر <AddIcon fontSize='small' /></Button>
        </div>
    )
}
