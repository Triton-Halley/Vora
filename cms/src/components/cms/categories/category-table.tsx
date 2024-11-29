"use client"
import React, { Fragment, useEffect, useState } from 'react'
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
import { useMoveToTrashCategoryByIdMutation } from '@/hooks/api-hooks/useCategories';
import { Loading } from '@/components/ui/loading';
import { Button } from '@/components/ui/button';
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover"
import { TPageableResponse } from '@/@types/type'
import { TGetCategoryResponse } from '@/services/api/category-api'
import { usePathname, useRouter } from 'next/navigation'
import { Application_Layout_Direction, dashboardPagesURL } from '@/config/application'


export interface ICategoryTableProps {
    data: TPageableResponse<TGetCategoryResponse>
}

export default function CategoryTable({ data }: ICategoryTableProps) {
    const scopeT = useScopedI18n("dashboard");
    const { mutateAsync: moveToTrash } = useMoveToTrashCategoryByIdMutation();
    const router = useRouter();
    const path = usePathname();
    const appDirection = Application_Layout_Direction
    const [deletePopoverOpen, setDeletePopoverOpen] = useState<{
        row_id: string | null,
        isOpen: boolean
    }>({
        isOpen: false,
        row_id: null
    });

    useEffect(() => {
        router.refresh()
    }, [path])

    return (
        <div className='mt-5'>
            <Table>
                <TableHeader>
                    <TableRow >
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
                    {data.data.map((category, index) => {
                        return <Fragment key={`${category.id}`}>
                            <TableRow >
                                <TableCell>{category.name}</TableCell>
                                <TableCell className='text-ellipsis text-nowrap overflow-hidden max-w-xs'>{category.description}</TableCell>
                                <TableCell>{category.user.name}</TableCell>
                                <TableCell>{new Date(category.update_date).toISOString()}</TableCell>
                                <TableCell>{new Date(category.created_date).toISOString()}</TableCell>
                                <TableCell align='center'><Link href={`${dashboardPagesURL.categories}/edit/${category.id}`} className='text-lg'><FiEdit2 /></Link></TableCell>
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
                                                    await moveToTrash(category.id, {
                                                        onError(error) {
                                                            toast.error(error.message)
                                                        },
                                                        onSuccess() {
                                                            toast.success(scopeT("messages.category_successfully_moved_to_trash"))
                                                            setDeletePopoverOpen({ row_id: null, isOpen: false })
                                                            router.refresh()
                                                        }
                                                    });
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
                        <TableCell colSpan={12} align={appDirection === "rtl" ? "left" : "right"} className='w-full'>
                            <Button className='mr-2' variant={"outline"} disabled={!data?.meta.page.hasPrevious} onClick={() => {
                                router.push(`categories?page=${data.meta.page.previousPage}`)
                            }}>
                                {appDirection === "rtl" ? <IoIosArrowForward /> : <IoIosArrowBack />}

                            </Button>
                            <Button variant={"outline"} onClick={() => {
                                router.push(`categories?page=${data.meta.page.nextPage}`)
                            }} disabled={!data?.meta.page.hasNext}>
                                {appDirection === "rtl" ? <IoIosArrowBack /> : <IoIosArrowForward />}
                            </Button>
                        </TableCell>
                    </TableRow>
                </TableFooter>
            </Table>
        </div>
    )
}
