import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useScopedI18n } from '@/lib/i18n/client'
import React from 'react'
import { IoSearch as SearchIcon } from "react-icons/io5";

export default function StockTableFilter() {
    const scopeT = useScopedI18n("dashboard.stocks")
    return (
        <div className='flex items-center gap-5 '>
            {/* Search */}
            <div className='flex items-center gap-1'>
                <Input type="search" placeholder={`${scopeT("filterButton.search.placeholder")}`} />
                <Button variant={"outline"} className='text-xl'><SearchIcon /></Button>
            </div>
        </div>
    )
}
