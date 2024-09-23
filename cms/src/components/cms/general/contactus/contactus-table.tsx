"use client"
import { TPageableResponse } from '@/@types/type'
import { Button } from '@/components/ui/button'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { Table, TableBody, TableCell, TableFooter, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { useScopedI18n } from '@/lib/i18n/client'
import { TGetContactusResponse } from '@/services/api/contactus-api'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import React, { useState } from 'react'
import { AiFillDelete } from 'react-icons/ai'
import { IoIosArrowBack, IoIosArrowForward, IoMdEye } from "react-icons/io";
import { MdDeleteOutline } from 'react-icons/md'


export interface IContactusTableProps {
    data: TPageableResponse<TGetContactusResponse>
}

export default function ContactusTable({ data }: IContactusTableProps) {
    const scopeT = useScopedI18n("dashboard");
    const [deletePopoverOpen, setDeletePopoverOpen] = useState<{
        row_id: string | null,
        isOpen: boolean
    }>({
        isOpen: false,
        row_id: null
    });
    const path = usePathname();
    const router = useRouter();
    return (
        <div className='mt-5'>
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>{scopeT("contactus.table.header.id")}</TableHead>
                        <TableHead>{scopeT("contactus.table.header.name")}</TableHead>
                        <TableHead>{scopeT("contactus.table.header.email")}</TableHead>
                        <TableHead>{scopeT("contactus.table.header.phoneNumber")}</TableHead>
                        <TableHead>{scopeT("contactus.table.header.subject")}</TableHead>
                        <TableHead>{scopeT("contactus.table.header.message")}</TableHead>
                        <TableHead>{scopeT("contactus.table.header.created_date")}</TableHead>
                        <TableHead>{scopeT("contactus.table.header.updated_date")}</TableHead>
                        <TableHead align='center'><IoMdEye className='text-2xl text-blue-500' /></TableHead>
                        <TableHead align='center'><AiFillDelete className='text-red-500 text-2xl' /></TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {data.data.map((contactus, index) => {
                        return <TableRow key={`faq-row-${index}-${contactus.id}`}>
                            <TableCell>{contactus.id}</TableCell>
                            <TableCell>{contactus.name}</TableCell>
                            <TableCell >{contactus.email}</TableCell>
                            <TableCell >{contactus.phoneNumber}</TableCell>
                            <TableCell >{contactus.subject}</TableCell>
                            <TableCell className='text-ellipsis text-nowrap overflow-hidden max-w-xs'>{contactus.message}</TableCell>
                            <TableCell>{new Date(contactus.updated_date).toISOString()}</TableCell>
                            <TableCell>{new Date(contactus.created_date).toISOString()}</TableCell>
                            <TableCell className='text-center'><IoMdEye /></TableCell>
                            <TableCell className='text-xl'>
                                <Popover open={deletePopoverOpen.row_id === contactus.id && deletePopoverOpen.isOpen}>
                                    <PopoverTrigger asChild>
                                        <Button variant="destructive" onClick={() => setDeletePopoverOpen({ row_id: contactus.id, isOpen: true })}><MdDeleteOutline className='text-xl' /></Button>
                                    </PopoverTrigger>
                                    <PopoverContent className="w-80 bg-white mx-5">
                                        <div>{scopeT("messages.are_you_sure_?")}</div>
                                        <div className='flex gap-2'>
                                            <Button variant={"outline"} onClick={() => setDeletePopoverOpen({ row_id: null, isOpen: false })}>{scopeT("general.popover.cancel")}</Button>
                                            <Button variant={"default"} className='bg-red-500' onClick={async (e) => {
                                                // await move_faq_to_trash({ faq_id: faq.id }, {
                                                //     onSuccess() {
                                                //         toast.success(scopeT("messages.faq_successfully_moved_to_trash"))
                                                //         refetch();
                                                //     },
                                                //     onError(error) {
                                                //         toast.error(error.message);
                                                //     },
                                                // });

                                                setDeletePopoverOpen({ row_id: null, isOpen: false })
                                            }}>{scopeT("general.popover.delete")}</Button>
                                        </div>
                                    </PopoverContent>
                                </Popover>
                            </TableCell>
                        </TableRow>
                    })}

                </TableBody>
                <TableFooter>
                    <TableRow>
                        <TableCell colSpan={9} align='right' className='w-full'>
                            <Button className='mr-2' variant={"outline"} disabled={!data?.meta.page.hasPrevious} onClick={() => {
                                router.push(path + `?p=${data.meta.page.currentPage - 1}`)
                            }}><IoIosArrowBack /></Button>
                            <Button variant={"outline"} onClick={() => {
                                router.push(path + `?p=${data.meta.page.currentPage + 1}`)
                            }} disabled={!data?.meta.page.hasNext}><IoIosArrowForward /></Button>
                        </TableCell>
                    </TableRow>
                </TableFooter>
            </Table>
        </div>
    )
}
