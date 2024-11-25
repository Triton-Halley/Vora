"use client"
import { TPageableResponse } from '@/@types/type'
import { Application_Layout_Direction, dashboardPagesURL } from '@/config/application';
import { useMoveFeedbackToTrashMutation } from '@/hooks/api-hooks/useFeedback';
import { useScopedI18n } from '@/lib/i18n/client';
import { TGetFeedbackResponse } from '@/services/api/feedback-api'
import { usePathname, useRouter } from 'next/navigation';
import React, { useState } from 'react'
import { Table, TableBody, TableCell, TableFooter, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { AiFillDelete } from 'react-icons/ai'
import { IoIosArrowBack, IoIosArrowForward, IoMdEye } from "react-icons/io";
import { MdDeleteOutline } from 'react-icons/md'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import Link from 'next/link';
import { FolderArrowDownIcon } from '@heroicons/react/20/solid';
export interface IFeedbackTableProps {
    data: TPageableResponse<TGetFeedbackResponse>
}

export default function FeedbackTable({ data }: IFeedbackTableProps) {
    const scopeT = useScopedI18n("dashboard");
    const [deletePopoverOpen, setDeletePopoverOpen] = useState<{
        row_id: string | null,
        isOpen: boolean
    }>({
        isOpen: false,
        row_id: null
    });
    const { mutateAsync: move_to_trash } = useMoveFeedbackToTrashMutation()
    const app_direction = Application_Layout_Direction;
    const path = usePathname();
    const router = useRouter();
    return (
        <div className='mt-5'>
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead align='center' className='text-center'>{scopeT("feedback.table.header.id")}</TableHead>
                        <TableHead align='center' className='text-center'>{scopeT("feedback.table.header.firstname")}</TableHead>
                        <TableHead align='center' className='text-center'>{scopeT("feedback.table.header.lastname")}</TableHead>
                        <TableHead align='center' className='text-center'>{scopeT("feedback.table.header.email")}</TableHead>
                        <TableHead align='center' className='text-center'>{scopeT("feedback.table.header.phone")}</TableHead>
                        <TableHead align='center' className='text-center'>{scopeT("feedback.table.header.message")}</TableHead>
                        <TableHead align='center' className='text-center'>{scopeT("feedback.table.header.status")}</TableHead>
                        <TableHead align='center' className='text-center'>{scopeT("feedback.table.header.feedback_response")}</TableHead>
                        <TableHead align='center' className='text-center'>{scopeT("feedback.table.header.created_date")}</TableHead>
                        <TableHead align='center' className='text-center'>{scopeT("feedback.table.header.updated_date")}</TableHead>
                        <TableHead align='center' className='text-center'>{scopeT("feedback.table.header.attachment")}</TableHead>
                        <TableHead align='center'><IoMdEye className='text-2xl text-blue-500' /></TableHead>
                        <TableHead align='center'><AiFillDelete className='text-red-500 text-2xl' /></TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {data.data.map((feedback, index) => {
                        return <TableRow key={`feedback-row-${index}-${feedback.id}`}>
                            <TableCell>{feedback.id}</TableCell>
                            <TableCell>{feedback.firstname}</TableCell>
                            <TableCell>{feedback.lastname}</TableCell>
                            <TableCell>{feedback.email}</TableCell>
                            <TableCell>{feedback.phone}</TableCell>
                            <TableCell className='text-ellipsis text-nowrap overflow-hidden max-w-xs'>{feedback.message}</TableCell>
                            <TableCell>{feedback.status}</TableCell>
                            <TableCell className='text-ellipsis text-nowrap overflow-hidden max-w-xs'>{feedback.feedback_response}</TableCell>
                            <TableCell>{new Date(feedback.created_date).toISOString()}</TableCell>
                            <TableCell>{new Date(feedback.updated_date).toISOString()}</TableCell>
                            <TableCell><Link href={feedback.attachment.url}><FolderArrowDownIcon className='w-6 h-6' /></Link></TableCell>
                            <TableCell><Link href={`${dashboardPagesURL.feedback}/${feedback.id}`}><IoMdEye className='w-6 h-6' /></Link></TableCell>
                            <TableCell className='text-xl'>
                                <Popover open={deletePopoverOpen.row_id === feedback.id && deletePopoverOpen.isOpen}>
                                    <PopoverTrigger asChild>
                                        <Button variant="destructive" onClick={() => setDeletePopoverOpen({ row_id: feedback.id, isOpen: true })}><MdDeleteOutline className='w-6 h-6' /></Button>
                                    </PopoverTrigger>
                                    <PopoverContent className="w-80 bg-white mx-5">
                                        <div>{scopeT("messages.are_you_sure_?")}</div>
                                        <div className='flex gap-2'>
                                            <Button variant={"outline"} onClick={() => setDeletePopoverOpen({ row_id: null, isOpen: false })}>{scopeT("general.popover.cancel")}</Button>
                                            <Button variant={"default"} className='bg-red-500' onClick={async (e) => {
                                                move_to_trash({ feedback_id: feedback.id }, {
                                                    onError(error, variables, context) {
                                                        toast.error(error.message)
                                                    },
                                                    onSuccess(data, variables, context) {
                                                        toast.success(scopeT("messages.feedback_moved_to_trash_successfully"))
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
                        <TableCell colSpan={13} align={app_direction === "ltr" ? "right" : "left"} className='w-full'>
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
