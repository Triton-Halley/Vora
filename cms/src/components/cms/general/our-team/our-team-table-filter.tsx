"use client"
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { IoSearch as SearchIcon } from "react-icons/io5";
import React from 'react'
import { useScopedI18n } from '@/lib/i18n/client';

export default function OurTeamTableFilter() {
    const scopeT = useScopedI18n("dashboard")
    return (
        <div className='flex items-center gap-5 '>
            {/* Search */}
            <div className='flex items-center gap-1'>
                <Input type="search" placeholder={`${scopeT("faq.filterButton.search.placeholder")}`} />
                <Button variant={"outline"} className='text-xl'><SearchIcon /></Button>
            </div>
        </div>
    )
}
