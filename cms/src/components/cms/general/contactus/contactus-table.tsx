"use client"
import { TPageableResponse } from '@/@types/type'
import { Button } from '@/components/ui/button'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { Table, TableBody, TableCell, TableFooter, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Application_Layout_Direction, dashboardPagesURL } from '@/config/application'
import { useMoveContactusToTrashMutation } from '@/hooks/api-hooks/useContactus'
import { useScopedI18n } from '@/lib/i18n/client'
import { TGetContactusResponse } from '@/services/api/contactus-api'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import React, { useState } from 'react'
import { AiFillDelete } from 'react-icons/ai'
import { IoIosArrowBack, IoIosArrowForward, IoMdEye } from "react-icons/io";
import { MdDeleteOutline } from 'react-icons/md'
import { toast } from 'sonner'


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
    const { mutateAsync: move_to_trash } = useMoveContactusToTrashMutation()
    const app_direction = Application_Layout_Direction;
    const path = usePathname();
    const router = useRouter();
    return (
        <div className='mt-5'>
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead align='center' className='text-center'>{scopeT("contactus.table.header.id")}</TableHead>
                        <TableHead align='center' className='text-center'>{scopeT("contactus.table.header.name")}</TableHead>
                        <TableHead align='center' className='text-center'>{scopeT("contactus.table.header.email")}</TableHead>
                        <TableHead align='center' className='text-center'>{scopeT("contactus.table.header.phoneNumber")}</TableHead>
                        <TableHead align='center' className='text-center'>{scopeT("contactus.table.header.subject")}</TableHead>
                        <TableHead align='center' className='text-center'>{scopeT("contactus.table.header.message")}</TableHead>
                        <TableHead align='center' className='text-center'>{scopeT("contactus.table.header.created_date")}</TableHead>
                        <TableHead align='center' className='text-center'>{scopeT("contactus.table.header.updated_date")}</TableHead>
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
                            <TableCell className='text-center '><div className='bg-slate-900 p-1 rounded-md'><Link href={`${dashboardPagesURL.contactUs}/${contactus.id}`}><IoMdEye className="text-white bg-slate-900  w-6 h-6 " />    </Link></div></TableCell>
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
                                                move_to_trash(contactus.id, {
                                                    onError(error, variables, context) {
                                                        toast.error(error.message)
                                                    },
                                                    onSuccess(data, variables, context) {
                                                        toast.success(scopeT("messages.contact_us_request_moved_to_trash_successfully"))
                                                        setDeletePopoverOpen({ row_id: null, isOpen: false })
                                                        router.refresh()
                                                    },
                                                })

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
                        <TableCell colSpan={10} align={app_direction === "ltr" ? "right" : "left"} className='w-full'>
                            <Button className='mr-2' variant={"outline"} disabled={!data?.meta.page.hasPrevious} onClick={() => {
                                router.push(path + `?p=${data.meta.page.currentPage - 1}`)
                            }}>
                                {app_direction === "rtl" ? <IoIosArrowForward /> : <IoIosArrowBack />}
                            </Button>
                            <Button variant={"outline"} onClick={() => {
                                router.push(path + `?p=${data.meta.page.currentPage + 1}`)
                            }} disabled={!data?.meta.page.hasNext}>
                                {app_direction === "rtl" ? <IoIosArrowBack /> : <IoIosArrowForward />}
                            </Button>
                        </TableCell>
                    </TableRow>
                </TableFooter>
            </Table>
        </div>
    )
}
