"use client"
import React, { Fragment, useState } from 'react'
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
    TableFooter
} from "@/components/ui/table"
import { toast } from 'sonner'
import { useScopedI18n } from '@/lib/i18n/client'
import { FiEdit, FiEdit2 } from "react-icons/fi";
import { AiFillDelete } from "react-icons/ai";
import { MdDeleteOutline } from "react-icons/md";
import Link from 'next/link';
import { useGetAllCategoryPerPage, useMoveToTrashCategoryByIdMutation } from '@/hooks/api-hooks/useCategories';
import { Loading } from '@/components/ui/loading';
import { Button } from '@/components/ui/button';
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover"


export default function CategoryTable() {
    const [page, setPage] = useState(0)
    const scopeT = useScopedI18n("dashboard");
    const { data: categories, isFetching, refetch } = useGetAllCategoryPerPage(page)
    const { mutateAsync: moveToTrash } = useMoveToTrashCategoryByIdMutation()
    const [deletePopoverOpen, setDeletePopoverOpen] = useState<{
        row_id: number | null,
        isOpen: boolean
    }>({
        isOpen: false,
        row_id: null
    });

    return (
        <div className='mt-5'>
            <Table>
                <TableHeader>
                    <TableRow >
                        <TableHead>{scopeT("category.table.header.id")}</TableHead>
                        <TableHead>{scopeT("category.table.header.name")}</TableHead>
                        <TableHead >{scopeT("category.table.header.description")}</TableHead>
                        <TableHead>{scopeT("category.table.header.author")}</TableHead>
                        <TableHead>{scopeT("category.table.header.lastUpdate")}</TableHead>
                        <TableHead>{scopeT("category.table.header.dateCreated")}</TableHead>
                        <TableHead align='center'><FiEdit className='text-2xl text-blue-500' /></TableHead>
                        <TableHead align='center'><AiFillDelete className='text-red-500 text-2xl' /></TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {isFetching && <TableRow>
                        <TableCell align='center' colSpan={9}><Loading /></TableCell>
                    </TableRow>}
                    {categories && categories.data.map((category, index) => {
                        return <Fragment key={`category-row-${index}`}>
                            <TableRow >
                                <TableCell>{category.id}</TableCell>
                                <TableCell>{category.name}</TableCell>
                                <TableCell className='text-ellipsis text-nowrap overflow-hidden max-w-xs'>{category.description}</TableCell>
                                <TableCell>{category.user.name}</TableCell>
                                <TableCell>{new Date(category.update_date).toISOString()}</TableCell>
                                <TableCell>{new Date(category.created_date).toISOString()}</TableCell>
                                <TableCell align='center'><Link href={`/categories/edit/${category.id}`} target='_blank' className='text-lg'><FiEdit2 /></Link></TableCell>
                                <TableCell align='center'>
                                    <Popover open={deletePopoverOpen.row_id === category.id && deletePopoverOpen.isOpen}>
                                        <PopoverTrigger asChild>
                                            <Button variant="destructive" onClick={() => setDeletePopoverOpen({ row_id: category.id, isOpen: true })}><MdDeleteOutline className='text-xl' /></Button>
                                        </PopoverTrigger>
                                        <PopoverContent className="w-80 bg-white mx-5">
                                            <div>{scopeT("messages.are_you_sure_?")}</div>
                                            <div className='flex gap-2'>
                                                <Button variant={"outline"}>{scopeT("general.popover.cancel")}</Button>
                                                <Button variant={"default"} className='bg-red-500' onClick={async (e) => {
                                                    const response = await moveToTrash(category.id);
                                                    refetch();
                                                    toast.success("Category successfully moved to trash")
                                                    setDeletePopoverOpen({ row_id: null, isOpen: false })
                                                }}>{scopeT("general.popover.delete")}</Button>
                                            </div>
                                        </PopoverContent>
                                    </Popover>
                                </TableCell>
                            </TableRow>


                        </Fragment>
                    })}
                </TableBody>
                <TableFooter>
                    <TableRow>
                        <TableCell colSpan={8} align='right' className='w-full'>
                            <Button className='mr-2' variant={"outline"} disabled={!categories?.meta.page.hasPrevious} onClick={() => {
                                setPage((prev) => prev - 1)
                            }}><IoIosArrowBack /></Button>
                            {/* <span>{categories?.pages}</span> */}
                            <Button variant={"outline"} onClick={() => {
                                setPage((prev) => prev + 1)
                            }} disabled={!categories?.meta.page.hasNext}><IoIosArrowForward /></Button>
                            {/* previous */}
                            {/* current page */}
                            {/* of */}
                            {/* total page */}
                            {/* next */}
                        </TableCell>
                    </TableRow>
                </TableFooter>
            </Table>
        </div>
    )
}
