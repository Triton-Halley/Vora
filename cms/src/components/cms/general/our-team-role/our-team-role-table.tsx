"use client"
import { Application_Layout_Direction, dashboardPagesURL } from '@/config/application';
import { useScopedI18n } from '@/lib/i18n/client';
import { usePathname, useRouter } from 'next/navigation';
import React, { useEffect, useState } from 'react'
import {
    Table,
    TableBody,
    TableCell,
    TableFooter,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { FiEdit, FiEdit2 } from "react-icons/fi";
import { AiFillDelete } from "react-icons/ai";
import { MdDeleteOutline } from "react-icons/md";
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { toast } from 'sonner';
import { IoIosArrowBack, IoIosArrowForward } from 'react-icons/io';
import { useMoveRoleToTrashMutation } from '@/hooks/api-hooks/useOurTeamRole';
import { TPageableResponse } from '@/@types/type';
import { TGetRoleResponse } from '@/services/api/ourteamrole-api';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
export interface IOurTeamRoleTableProps {
    data: TPageableResponse<TGetRoleResponse>
}

export default function OurTeamRoleTable({ data }: IOurTeamRoleTableProps) {
    const scopeT = useScopedI18n("dashboard");
    const router = useRouter();
    const path = usePathname();
    const appDirection = Application_Layout_Direction
    const { mutateAsync: move_to_trash } = useMoveRoleToTrashMutation()
    const [deletePopoverOpen, setDeletePopoverOpen] = useState<{
        row_id: string | null,
        isOpen: boolean
    }>({
        isOpen: false,
        row_id: null
    });

    useEffect(() => {
        router.refresh();
    }, [path])

    return (
        <div className='mt-5'>
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead className='text-center'>{scopeT("ourteamRole.table.header.name")}</TableHead>
                        <TableHead className='text-center'>{scopeT("ourteamRole.table.header.dateCreated")}</TableHead>
                        <TableHead className='text-center'>{scopeT("ourteamRole.table.header.lastUpdate")}</TableHead>
                        <TableHead align='center'><FiEdit className='text-2xl text-blue-500' /></TableHead>
                        <TableHead align='center'><AiFillDelete className='text-red-500 text-2xl' /></TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {data.data.map((role, index) => {
                        return <TableRow key={`role-row-${index}-${role.id}`}>
                            <TableCell className='text-center'>{role.name}</TableCell>
                            <TableCell className='text-center'>{new Date(role.create_date).toISOString()}</TableCell>
                            <TableCell className='text-center'>{new Date(role.update_date).toISOString()}</TableCell>
                            <TableCell className='text-center'><Link href={`${dashboardPagesURL.ourteamRole}/edit/${role.id}`} className='text-lg'><FiEdit2 /></Link></TableCell>
                            <TableCell className='text-xl'>
                                <Popover open={deletePopoverOpen.row_id === role.id && deletePopoverOpen.isOpen}>
                                    <PopoverTrigger asChild>
                                        <Button variant="destructive" onClick={() => setDeletePopoverOpen({ row_id: role.id, isOpen: true })}><MdDeleteOutline className='text-xl' /></Button>
                                    </PopoverTrigger>
                                    <PopoverContent className="w-80 bg-white mx-5">
                                        <div>{scopeT("messages.are_you_sure_?")}</div>
                                        <div className='flex gap-2'>
                                            <Button variant={"outline"} onClick={() => setDeletePopoverOpen({ row_id: null, isOpen: false })}>{scopeT("general.popover.cancel")}</Button>
                                            <Button variant={"default"} className='bg-red-500' onClick={async (e) => {
                                                await move_to_trash({ id: role.id }, {
                                                    onSuccess() {
                                                        toast.success(scopeT("messages.profile_successfully_moved_to_trash"))
                                                        router.refresh()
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
                        <TableCell colSpan={5} align={appDirection === "rtl" ? "left" : "right"} className='w-full'>
                            <Button className='mr-2' variant={"outline"} disabled={!data?.meta.page.hasPrevious} onClick={() => {
                                router.push(`our-team?page=${data.meta.page.previousPage}`)
                            }}>
                                {appDirection === "rtl" ? <IoIosArrowForward /> : <IoIosArrowBack />}

                            </Button>
                            <Button variant={"outline"} onClick={() => {
                                router.push(`our-team?page=${data.meta.page.nextPage}`)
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
