"use client"
import React, { useState } from 'react'
import {
    Table,
    TableBody,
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
import Link from 'next/link';
import { useGetAllFaqQuery, useMoveFaqToTrashMutation } from '@/hooks/api-hooks/useFaqs';
import { Loading } from '@/components/ui/loading';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { IoIosArrowBack, IoIosArrowForward } from 'react-icons/io';
import { TPageableResponse } from '@/@types/type';
import { TGetOurTeamResponse } from '@/services/api/ourteam-api';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { useMoveProfileToTrashMutation } from '@/hooks/api-hooks/useOurTeam';
import { Application_Layout_Direction } from "@/config/application"

export interface IOurTeamTableProps {
    data: TPageableResponse<TGetOurTeamResponse>
}


export default function OurTeamTable(props: IOurTeamTableProps) {
    const scopeT = useScopedI18n("dashboard");
    const router = useRouter();
    const appDirection = Application_Layout_Direction
    const [page, setPage] = useState(0);
    const { mutateAsync: move_profile_to_trash } = useMoveProfileToTrashMutation();
    const [deletePopoverOpen, setDeletePopoverOpen] = useState<{
        row_id: string | null,
        isOpen: boolean
    }>({
        isOpen: false,
        row_id: null
    });
    console.log("data : ", props.data)
    return (
        <div className='mt-5'>
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead className='text-center'>{scopeT("ourteam.table.header.avatar")}</TableHead>
                        <TableHead className='text-center'>{scopeT("ourteam.table.header.id")}</TableHead>
                        <TableHead className='text-center'>{scopeT("ourteam.table.header.name")}</TableHead>
                        <TableHead className='text-center'>{scopeT("ourteam.table.header.description")}</TableHead>
                        <TableHead className='text-center'>{scopeT("ourteam.table.header.description")}</TableHead>
                        <TableHead className='text-center'>{scopeT("ourteam.table.header.lastUpdate")}</TableHead>
                        <TableHead className='text-center'>{scopeT("ourteam.table.header.dateCreated")}</TableHead>
                        <TableHead align='center'><FiEdit className='text-2xl text-blue-500' /></TableHead>
                        <TableHead align='center'><AiFillDelete className='text-red-500 text-2xl' /></TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {props.data && props.data.data.map((profile, index) => {
                        return <TableRow key={`profile-row-${index}-${profile.id}`}>
                            <TableCell className='flex justify-center'><Image src={profile.attachment.url} alt='avatar' width={100} height={100} className='rounded-full w-10 h-10 object-cover' /></TableCell>
                            <TableCell className='text-center'>{profile.id}</TableCell>
                            <TableCell className='text-center'>{profile.name}</TableCell>
                            <TableCell className='text-center'>{profile.role}</TableCell>
                            <TableCell className='text-ellipsis text-nowrap overflow-hidden max-w-xs'>{profile.description}</TableCell>
                            <TableCell className='text-center'>{new Date(profile.updated_date).toISOString()}</TableCell>
                            <TableCell className='text-center'>{new Date(profile.created_date).toISOString()}</TableCell>
                            <TableCell className='text-center'><Link href={`our-team/edit/${profile.id}`} className='text-lg'><FiEdit2 /></Link></TableCell>
                            <TableCell className='text-xl'>
                                <Popover open={deletePopoverOpen.row_id === profile.id && deletePopoverOpen.isOpen}>
                                    <PopoverTrigger asChild>
                                        <Button variant="destructive" onClick={() => setDeletePopoverOpen({ row_id: profile.id, isOpen: true })}><MdDeleteOutline className='text-xl' /></Button>
                                    </PopoverTrigger>
                                    <PopoverContent className="w-80 bg-white mx-5">
                                        <div>{scopeT("messages.are_you_sure_?")}</div>
                                        <div className='flex gap-2'>
                                            <Button variant={"outline"} onClick={() => setDeletePopoverOpen({ row_id: null, isOpen: false })}>{scopeT("general.popover.cancel")}</Button>
                                            <Button variant={"default"} className='bg-red-500' onClick={async (e) => {
                                                await move_profile_to_trash({ id: profile.id }, {
                                                    onSuccess() {
                                                        toast.success(scopeT("messages.faq_successfully_moved_to_trash"))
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
                        <TableCell colSpan={9} align={appDirection === "rtl" ? "left" : "right"} className='w-full'>
                            <Button className='mr-2' variant={"outline"} disabled={!props.data?.meta.page.hasPrevious} onClick={() => {
                                setPage((prev) => prev - 1)
                                router.push(`our-team?page=${props.data.meta.page.nextPage}`)
                            }}>
                                {appDirection === "rtl" ? <IoIosArrowForward /> : <IoIosArrowBack />}

                            </Button>
                            <Button variant={"outline"} onClick={() => {
                                router.push(`our-team?page=${props.data.meta.page.previousPage}`)
                            }} disabled={!props.data?.meta.page.hasNext}>
                                {appDirection === "rtl" ?   <IoIosArrowBack />:<IoIosArrowForward />}
                            </Button>
                        </TableCell>
                    </TableRow>
                </TableFooter>
            </Table>
        </div>
    )
}
