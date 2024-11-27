import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input'
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { useScopedI18n } from '@/lib/i18n/client'
import React from 'react'
import { IoSearch as SearchIcon } from "react-icons/io5";

export default function TableFilter() {
    const scopeT = useScopedI18n("dashboard")
    return (
        <div className='flex items-center gap-5'>
            {/* Search */}
            <div className='flex items-center gap-1'>
                <Input type="search" placeholder={`${scopeT("article.filterButton.search.placeholder")}`} />
                <Button variant={"outline"} className='text-xl'><SearchIcon /></Button>
            </div>
            {/* sort by Publish Status */}
            <div>
                <Select>
                    <SelectTrigger >
                        <SelectValue placeholder={scopeT("article.table.header.status")} />
                    </SelectTrigger>
                    <SelectContent className='bg-white'>
                        <SelectItem value="publish">{scopeT("article.edit.form.articleStatus.publish")}</SelectItem>
                        <SelectItem value="draft">{scopeT("article.edit.form.articleStatus.draft")}</SelectItem>
                        <SelectItem value="review">{scopeT("article.edit.form.articleStatus.review")}</SelectItem>
                    </SelectContent>
                </Select>
            </div>
        </div>
    )
}
