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
export default function FaqTable() {
    const scopeT = useScopedI18n("dashboard");
    const [page, setPage] = useState(0);
    const { data: faqs, isFetching: isFetchingFaqs, refetch } = useGetAllFaqQuery({ page })
    const { mutateAsync: move_faq_to_trash } = useMoveFaqToTrashMutation();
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
                        <TableHead>{scopeT("faq.table.header.id")}</TableHead>
                        <TableHead>{scopeT("faq.table.header.question")}</TableHead>
                        <TableHead>{scopeT("faq.table.header.answer")}</TableHead>
                        <TableHead>{scopeT("faq.table.header.lastUpdate")}</TableHead>
                        <TableHead>{scopeT("faq.table.header.dateCreated")}</TableHead>
                        <TableHead align='center'><FiEdit className='text-2xl text-blue-500' /></TableHead>
                        <TableHead align='center'><AiFillDelete className='text-red-500 text-2xl' /></TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {isFetchingFaqs && <TableRow>
                        <TableCell align='center' colSpan={9}><Loading /></TableCell>
                    </TableRow>}
                    {faqs && faqs.data.map((faq, index) => {
                        return <TableRow key={`faq-row-${index}-${faq.id}`}>
                            <TableCell>{faq.id}</TableCell>
                            <TableCell>{faq.question}</TableCell>
                            <TableCell className='text-ellipsis text-nowrap overflow-hidden max-w-xs'>{faq.answer}</TableCell>
                            <TableCell>{new Date(faq.update_date).toISOString()}</TableCell>
                            <TableCell>{new Date(faq.create_date).toISOString()}</TableCell>
                            <TableCell className='text-center'><Link href={`faq/edit/${faq.id}`} target='_blank' className='text-lg'><FiEdit2 /></Link></TableCell>
                            <TableCell className='text-xl'>
                                <Popover open={deletePopoverOpen.row_id === faq.id && deletePopoverOpen.isOpen}>
                                    <PopoverTrigger asChild>
                                        <Button variant="destructive" onClick={() => setDeletePopoverOpen({ row_id: faq.id, isOpen: true })}><MdDeleteOutline className='text-xl' /></Button>
                                    </PopoverTrigger>
                                    <PopoverContent className="w-80 bg-white mx-5">
                                        <div>{scopeT("messages.are_you_sure_?")}</div>
                                        <div className='flex gap-2'>
                                            <Button variant={"outline"} onClick={() => setDeletePopoverOpen({ row_id: null, isOpen: false })}>{scopeT("general.popover.cancel")}</Button>
                                            <Button variant={"default"} className='bg-red-500' onClick={async (e) => {
                                                await move_faq_to_trash({ faq_id: faq.id }, {
                                                    onSuccess() {
                                                        toast.success(scopeT("messages.faq_successfully_moved_to_trash"))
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
                            <Button className='mr-2' variant={"outline"} disabled={!faqs?.meta.page.hasPrevious} onClick={() => {
                                setPage((prev) => prev - 1)
                            }}><IoIosArrowBack /></Button>

                            <Button variant={"outline"} onClick={() => {
                                setPage((prev) => prev + 1)
                            }} disabled={!faqs?.meta.page.hasNext}><IoIosArrowForward /></Button>
                        </TableCell>
                    </TableRow>
                </TableFooter>
            </Table>
        </div>
    )
}
