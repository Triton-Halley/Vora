"use client"
import { useGetAllCommentsQuery, useMoveCommentToTrashMutation, useUpdateCommentMutation } from '@/hooks/api-hooks/useComments';
import { useScopedI18n } from '@/lib/i18n/client';
import React, { Fragment, useState } from 'react'
import {
    Table,
    TableBody,
    TableCaption,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
    TableFooter
} from "@/components/ui/table"
import { FiEdit, FiEdit2 } from "react-icons/fi";
import { AiFillDelete } from "react-icons/ai";
import { MdDeleteOutline } from "react-icons/md";
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Loading } from '@/components/ui/loading';
import { toast } from 'sonner'
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
export default function CommentsTable() {
    const scopeT = useScopedI18n("dashboard");
    const [page, setPage] = useState(0);
    const { data: comments, status: get_comments_status, refetch: refetch_get_comments } = useGetAllCommentsQuery({ page });
    const { mutateAsync: move_comment_to_trash, status: move_comment_to_trash_status } = useMoveCommentToTrashMutation();
    const { mutateAsync: update_comment, status: update_comment_status } = useUpdateCommentMutation()
    const [commentSelectState, setCommentSelectState] = useState<"0" | "1" | undefined | string>(undefined)
    const [deletePopoverOpen, setDeletePopoverOpen] = useState<{
        row_id: number | null,
        isOpen: boolean
    }>({
        isOpen: false,
        row_id: null
    });
    const [editPopoverOpen, setEditPopoverOpen] = useState<{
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
                    <TableRow>
                        <TableHead>{scopeT("comments.table.header.id")}</TableHead>
                        <TableHead>{scopeT("comments.table.header.username")}</TableHead>
                        <TableHead>{scopeT("comments.table.header.email")}</TableHead>
                        <TableHead>{scopeT("comments.table.header.comment")}</TableHead>
                        <TableHead>{scopeT("comments.table.header.status")}</TableHead>
                        <TableHead>{scopeT("comments.table.header.lastUpdate")}</TableHead>
                        <TableHead>{scopeT("comments.table.header.dateCreated")}</TableHead>
                        <TableHead align='center'><FiEdit className='text-2xl text-blue-500' /></TableHead>
                        <TableHead align='center'><AiFillDelete className='text-red-500 text-2xl' /></TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {get_comments_status === "pending" && <TableRow>
                        <TableCell align='center' colSpan={11}><Loading /></TableCell>
                    </TableRow>}
                    {get_comments_status === "success" && comments.data.map((comment, index) => {
                        return <Fragment key={`article-row-${index}`}>
                            <TableRow>
                                <TableCell>{comment.id}</TableCell>
                                <TableCell>{comment.username}</TableCell>
                                <TableCell>{comment.email}</TableCell>
                                <TableCell >{comment.comment}</TableCell>
                                <TableCell >{comment.status === 1 ? scopeT("comments.table.placeholder.publish") : scopeT("comments.table.placeholder.draft")}</TableCell>
                                <TableCell>{new Date(comment.update_date).toDateString()}</TableCell>
                                <TableCell>{new Date(comment.create_date).toDateString()}</TableCell>
                                <TableCell className='text-center'>
                                    <Popover open={editPopoverOpen.row_id === comment.id && editPopoverOpen.isOpen}>
                                        <PopoverTrigger asChild>
                                            <Button variant="destructive" onClick={() => setEditPopoverOpen({ row_id: comment.id, isOpen: true })}><FiEdit2 /></Button>
                                        </PopoverTrigger>
                                        <PopoverContent className="w-80 bg-white mx-5">
                                            <div>{scopeT("messages.edit_comment_status")}</div>
                                            <div className='my-5'>
                                                <Select onValueChange={(value) => setCommentSelectState(value)} defaultValue={comment.status.toString()}>
                                                    <SelectTrigger className='rounded-md'>
                                                        <SelectValue placeholder={scopeT("comments.table.placeholder.status")} />
                                                    </SelectTrigger>
                                                    <SelectContent className='bg-white rounded-md !z-[60]'>
                                                        <SelectItem value={"1"}>{scopeT("comments.table.placeholder.publish")}</SelectItem>
                                                        <SelectItem value="0">{scopeT("comments.table.placeholder.draft")}</SelectItem>
                                                    </SelectContent>
                                                </Select>
                                            </div>
                                            <div className='flex gap-2'>
                                                <Button variant={"outline"} onClick={() => setEditPopoverOpen({ row_id: null, isOpen: false })}>{scopeT("general.popover.cancel")}</Button>
                                                <Button variant={"default"} className='bg-red-500' onClick={async (e) => {
                                                    await update_comment({ comment_id: comment.id, comment: { status: commentSelectState ? +commentSelectState : 0 } }, {
                                                        onError(error) {
                                                            toast.error(error.message)
                                                        },
                                                        onSuccess() {
                                                            refetch_get_comments();
                                                            toast.success(scopeT("messages.comment_updated_successfully"))
                                                            setEditPopoverOpen({ row_id: null, isOpen: false })

                                                        },
                                                    });
                                                }}>{scopeT("general.popover.update")}</Button>
                                            </div>
                                        </PopoverContent>
                                    </Popover></TableCell>
                                <TableCell className='text-xl'>
                                    <Popover open={deletePopoverOpen.row_id === comment.id && deletePopoverOpen.isOpen}>
                                        <PopoverTrigger asChild>
                                            <Button variant="destructive" onClick={() => setDeletePopoverOpen({ row_id: comment.id, isOpen: true })}><MdDeleteOutline className='text-xl' /></Button>
                                        </PopoverTrigger>
                                        <PopoverContent className="w-80 bg-white mx-5">
                                            <div>{scopeT("messages.are_you_sure_?")}</div>
                                            <div className='flex gap-2'>
                                                <Button variant={"outline"} onClick={() => setDeletePopoverOpen({ row_id: null, isOpen: false })}>{scopeT("general.popover.cancel")}</Button>
                                                <Button variant={"default"} className='bg-red-500' onClick={async (e) => {
                                                    const response = await move_comment_to_trash({ comment_id: comment.id }, {

                                                    });
                                                    refetch_get_comments();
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
                        <TableCell colSpan={11} align='right' className='w-full'>
                            <Button className='mr-2' variant={"outline"} disabled={!comments?.meta.page.hasPrevious} onClick={() => {
                                setPage((prev) => prev - 1)
                            }}><IoIosArrowBack /></Button>
                            <Button variant={"outline"} onClick={() => {
                                setPage((prev) => prev + 1)
                            }} disabled={!comments?.meta.page.hasNext}><IoIosArrowForward /></Button>
                        </TableCell>
                    </TableRow>
                </TableFooter>
            </Table>
        </div>
    )
}
