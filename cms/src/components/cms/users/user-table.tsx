"use client"
import React, { useState } from 'react'
import {
    Table,
    TableBody,
    TableCaption,
    TableCell,
    TableFooter,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { useScopedI18n } from '@/lib/i18n/client'
import { FiEdit, FiEdit2 } from "react-icons/fi";
import { AiFillDelete } from "react-icons/ai";
import { MdDeleteOutline } from "react-icons/md";
import Chip from '@/components/ui/chip';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { useGetAllUsersQuery, useMoveUserToTrashMutation } from '@/hooks/api-hooks/useUsers';
import { Loading } from '@/components/ui/loading';
import { IoIosArrowBack, IoIosArrowForward } from 'react-icons/io';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { toast } from 'sonner';
import { dashboardPagesURL } from '@/config/application';


export default function UserTable() {
    const scopeT = useScopedI18n("dashboard");
    const [page, setPage] = useState(0)
    const { data: users, isFetching, refetch } = useGetAllUsersQuery({ page })
    const { mutateAsync: moveUserToTrash } = useMoveUserToTrashMutation()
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
                    <TableRow>
                        <TableHead align='center' className='text-center'>{scopeT("user.table.header.name")}</TableHead>
                        <TableHead align='center' className='text-center'>{scopeT("user.table.header.email")}</TableHead>
                        <TableHead align='center' className='text-center'>{scopeT("user.table.header.role")}</TableHead>
                        <TableHead align='center' className='text-center'>{scopeT("user.table.header.status")}</TableHead>
                        <TableHead align='center' className='text-center'>{scopeT("user.table.header.lastUpdate")}</TableHead>
                        <TableHead align='center' className='text-center'>{scopeT("user.table.header.dateCreated")}</TableHead>
                        <TableHead align='center' className='text-center'><FiEdit className='text-2xl text-blue-500' /></TableHead>
                        <TableHead align='center' className='text-center'><AiFillDelete className='text-red-500 text-2xl' /></TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {isFetching && <TableRow>
                        <TableCell align='center' colSpan={9}><Loading /></TableCell>
                    </TableRow>}
                    {users && users.data.map((user, index) => {
                        return <TableRow key={`user-row-${index}-${user.id}`}>
                            <TableCell align='center' className='text-center'>{user.name}</TableCell>
                            <TableCell align='center' className='text-center'>{user.email}</TableCell>
                            <TableCell align='center' className='text-center'>{user.role}</TableCell>
                            <TableCell align='center' className='text-center'>{user.status === 1 ? scopeT("general.active") : scopeT("general.inActive")}</TableCell>
                            <TableCell align='center' className='text-center'>{new Date(user.update_date).toISOString()}</TableCell>
                            <TableCell align='center' className='text-center'>{new Date(user.created_date).toISOString()}</TableCell>
                            <TableCell className='text-center'><Link href={`${dashboardPagesURL.users}/edit/${user.id}`} target='_blank' className='text-lg'><FiEdit2 /></Link></TableCell>
                            <TableCell align='center'>
                                <Popover open={deletePopoverOpen.row_id === user.id && deletePopoverOpen.isOpen}>
                                    <PopoverTrigger asChild>
                                        <Button variant="destructive" onClick={() => setDeletePopoverOpen({ row_id: user.id, isOpen: true })}><MdDeleteOutline className='text-xl' /></Button>
                                    </PopoverTrigger>
                                    <PopoverContent className="w-80 bg-white mx-5">
                                        <div>{scopeT("messages.are_you_sure_?")}</div>
                                        <div className='flex gap-2'>
                                            <Button variant={"outline"} onClick={() => setDeletePopoverOpen({ row_id: null, isOpen: false })}>{scopeT("general.popover.cancel")}</Button>
                                            <Button variant={"default"} className='bg-red-500' onClick={async (e) => {
                                                await moveUserToTrash({ user_id: user.id }, {
                                                    onSuccess() {
                                                        toast.success(scopeT("messages.user_successfully_moved_to_trash"))
                                                        refetch();
                                                    },
                                                    onError(error) {
                                                        toast.error(error.message);
                                                    },
                                                });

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
                            <Button className='mr-2' variant={"outline"} disabled={!users?.meta.page.hasPrevious} onClick={() => {
                                setPage((prev) => prev - 1)
                            }}><IoIosArrowBack /></Button>

                            <Button variant={"outline"} onClick={() => {
                                setPage((prev) => prev + 1)
                            }} disabled={!users?.meta.page.hasNext}><IoIosArrowForward /></Button>
                        </TableCell>
                    </TableRow>
                </TableFooter>
            </Table>
        </div>
    )
}
