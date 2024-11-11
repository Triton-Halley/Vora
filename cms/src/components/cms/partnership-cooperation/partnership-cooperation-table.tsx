"use client"
import { TPageableResponse } from '@/@types/type'
import { Table, TableBody, TableCell, TableFooter, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { useScopedI18n } from '@/lib/i18n/client'
import { TPCR } from '@/services/api/pcr-api'
import Link from 'next/link'
import React, { Fragment, useState } from 'react'
import { AiFillDelete } from 'react-icons/ai'
import { IoEye } from "react-icons/io5";
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover"
import { Button } from '@/components/ui/button'
import { toast } from 'sonner'
import { MdDeleteOutline } from 'react-icons/md'
import { useMovePartnershipToTrashByIdMutation } from '@/hooks/api-hooks/usePartnership'
import { useRouter } from 'next/navigation';
import { IoIosArrowBack, IoIosArrowForward } from 'react-icons/io'
import { FiEdit, FiEdit2, FiEye } from "react-icons/fi";
import { Application_Layout_Direction } from '@/config/application'

export interface IPartnershipCooperationTableProps {
    data: TPageableResponse<TPCR>
}

export default function PartnershipCooperationTable(props: IPartnershipCooperationTableProps) {
    const scopeT = useScopedI18n("dashboard");
    const router = useRouter();
    const app_direction = Application_Layout_Direction;
    const partnership_data = props.data.data;
    const { mutateAsync: moveToTrash, } = useMovePartnershipToTrashByIdMutation()
    const [deletePopoverOpen, setDeletePopoverOpen] = useState<{
        row_id: string | null,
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
                        <TableHead align='center' className='text-center'>{scopeT("partnership.table.header.id")}</TableHead>
                        <TableHead className='text-center'>{scopeT("partnership.table.header.type")}</TableHead>
                        <TableHead className='text-center'>{scopeT("partnership.table.header.name")}</TableHead>
                        <TableHead className='text-center'>{scopeT("partnership.table.header.status")}</TableHead>
                        <TableHead className='text-center'>{scopeT("partnership.table.header.phone")}</TableHead>
                        <TableHead className='text-center'>{scopeT("partnership.table.header.dateCreated")}</TableHead>
                        <TableHead className='text-center'>{scopeT("partnership.table.header.lastUpdate")}</TableHead>
                        <TableHead align='center'><FiEdit className='text-black text-2xl' /></TableHead>
                        <TableHead align='center'><IoEye className='text-black text-2xl' /></TableHead>
                        <TableHead align='center'><AiFillDelete className='text-red-500 text-2xl' /></TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {partnership_data.map((partnership, index) => {
                        return <Fragment key={`partnership-row-${index}`}>
                            <TableRow>
                                <TableCell className='text-center'>{partnership.id}</TableCell>
                                <TableCell className='text-center'>{partnership.application.type}</TableCell>
                                <TableCell className='text-center'>{`${partnership.application.firstName} ${partnership.application.lastName}`}</TableCell>
                                <TableCell className={`text-center uppercase `}><span className={`w-fit px-2 py-1 rounded-full ${partnership.status === "pending" ? "bg-blue-500" : partnership.status === "approve" ? "bg-green-500" : "bg-red-500"}`}>{partnership.status}</span></TableCell>
                                <TableCell className='text-center'>{partnership.phone}</TableCell>
                                <TableCell className='text-center'>{new Date(partnership.create_date).toISOString()}</TableCell>
                                <TableCell className='text-center'>{new Date(partnership.update_date).toISOString()}</TableCell>
                                <TableCell className='text-center'><Link href={`/dashboard/general-settings/partnership-cooperation-requests/update/${partnership.id}`} className='text-lg'><FiEdit2 /></Link></TableCell>
                                <TableCell className='text-center'><Link href={`/dashboard/general-settings/partnership-cooperation-requests/${partnership.id}`} className='text-lg'><FiEye /></Link></TableCell>
                                <TableCell className='text-xl'>
                                    <Popover open={deletePopoverOpen.row_id === partnership.id && deletePopoverOpen.isOpen}>
                                        <PopoverTrigger asChild>
                                            <Button variant="destructive" onClick={() => setDeletePopoverOpen({ row_id: partnership.id, isOpen: true })}><MdDeleteOutline className='text-xl' /></Button>
                                        </PopoverTrigger>
                                        <PopoverContent className="w-80 bg-white mx-5">
                                            <div>{scopeT("messages.are_you_sure_?")}</div>
                                            <div className='flex gap-2'>
                                                <Button variant={"outline"}>{scopeT("general.popover.cancel")}</Button>
                                                <Button variant={"default"} className='bg-red-500' onClick={async (e) => {
                                                    moveToTrash({ pcr_id: partnership.id }, {
                                                        onError(error) {
                                                            toast.error(error.message);
                                                        },
                                                        onSuccess() {
                                                            toast.success(scopeT("messages.partnership_request_moved_to_trash_successfully"))
                                                            setDeletePopoverOpen({ row_id: null, isOpen: false })
                                                            router.refresh()
                                                        },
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
                        <TableCell colSpan={12} align={app_direction === "ltr" ? "right" : "left"} className='w-full'>
                            <Button className='mr-2' variant={"outline"} disabled={!props.data?.meta.page.hasPrevious} onClick={() => {
                                // setPage((prev) => prev - 1)
                                router.push(`/dashboard/general-settings/partnership-cooperation-requests?page=${props.data.meta.page.previousPage}`)
                            }}>
                                {app_direction === "rtl" ? <IoIosArrowForward /> : <IoIosArrowBack />}

                            </Button>
                            {/* <span>{categories?.pages}</span> */}
                            <Button variant={"outline"} onClick={() => {
                                // setPage((prev) => prev + 1)
                                router.push(`/dashboard/general-settings/partnership-cooperation-requests?page=${props.data.meta.page.nextPage}`)
                            }} disabled={!props.data?.meta.page.hasNext}>
                                {app_direction === "rtl" ? <IoIosArrowBack /> : <IoIosArrowForward />}

                            </Button>
                        </TableCell>
                    </TableRow>
                </TableFooter>
            </Table>
        </div>
    )
}
