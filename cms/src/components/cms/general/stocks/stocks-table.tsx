import { TPageableResponse } from '@/@types/type'
import { Button } from '@/components/ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Table, TableBody, TableCell, TableFooter, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Application_Layout_Direction } from '@/config/application';
import { useMoveStockToTrashMutation } from '@/hooks/api-hooks/useStocks';
import { useScopedI18n } from '@/lib/i18n/client';
import { TGetStockResponse } from '@/services/api/stock-api'
import Link from 'next/link';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import React, { useCallback, useState } from 'react'
import { AiFillDelete } from 'react-icons/ai';
import { FiEdit, FiEdit2 } from 'react-icons/fi';
import { IoIosArrowBack, IoIosArrowForward } from 'react-icons/io';
import { MdDeleteOutline } from 'react-icons/md';
import { toast } from 'sonner';

export interface IStocksTableProps {
    data: TPageableResponse<TGetStockResponse>
}

export default function StocksTable(props: IStocksTableProps) {
    const scopeT = useScopedI18n("dashboard");
    const router = useRouter();
    const pathname = usePathname();
    const searchparams = useSearchParams()
    const appDirection = Application_Layout_Direction
    const { mutateAsync: move_stock_to_trash } = useMoveStockToTrashMutation();
    const [deletePopoverOpen, setDeletePopoverOpen] = useState<{
        row_id: string | null,
        isOpen: boolean
    }>({
        isOpen: false,
        row_id: null
    });
    const onUpdateSearchParams = useCallback((page: number) => {
        const params = searchparams.toString().split("&");
        const index_page_param = params.findIndex((params) => params.includes("page"))
        if (index_page_param >= 0) {
            params[index_page_param] = `page=${page}`
            router.push(`stocks?${params.join("&")}`)
        } else {
            router.push(`stocks?page=${page}${searchparams.toString().length > 0 ? `&${searchparams.toString()}` : ""}`)
        }
    }, [searchparams])
    return (
        <div className='mt-5'>
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead className='text-center'>{scopeT("stocks.table.header.id")}</TableHead>
                        <TableHead className='text-center'>{scopeT("stocks.table.header.stock_name")}</TableHead>
                        <TableHead className='text-center'>{scopeT("stocks.table.header.stock_value")}</TableHead>
                        <TableHead className='text-center'>{scopeT("stocks.table.header.lastUpdate")}</TableHead>
                        <TableHead className='text-center'>{scopeT("stocks.table.header.dateCreated")}</TableHead>
                        <TableHead align='center'><FiEdit className='text-2xl text-blue-500' /></TableHead>
                        <TableHead align='center'><AiFillDelete className='text-red-500 text-2xl' /></TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {props.data && props.data.data.map((stock, index) => {
                        return <TableRow key={`profile-row-${index}-${stock.id}`}>
                            <TableCell className='text-center'>{stock.id}</TableCell>
                            <TableCell className='text-center'>{stock.stock_name}</TableCell>
                            <TableCell className='text-center'>{stock.stock_value}</TableCell>
                            <TableCell className='text-center'>{new Date(stock.updated_date).toISOString()}</TableCell>
                            <TableCell className='text-center'>{new Date(stock.created_date).toISOString()}</TableCell>
                            <TableCell className='text-center'><Link href={`stocks/edit/${stock.id}`} className='text-lg'><FiEdit2 /></Link></TableCell>
                            <TableCell className='text-xl'>
                                <Popover open={deletePopoverOpen.row_id === stock.id && deletePopoverOpen.isOpen}>
                                    <PopoverTrigger asChild>
                                        <Button variant="destructive" onClick={() => setDeletePopoverOpen({ row_id: stock.id, isOpen: true })}><MdDeleteOutline className='text-xl' /></Button>
                                    </PopoverTrigger>
                                    <PopoverContent className="w-80 bg-white mx-5">
                                        <div>{scopeT("messages.are_you_sure_?")}</div>
                                        <div className='flex gap-2'>
                                            <Button variant={"outline"} onClick={() => setDeletePopoverOpen({ row_id: null, isOpen: false })}>{scopeT("general.popover.cancel")}</Button>
                                            <Button variant={"default"} className='bg-red-500' onClick={async (e) => {
                                                await move_stock_to_trash({ id: stock.id }, {
                                                    onSuccess() {
                                                        toast.success(scopeT("messages.stocks_successfully_moved_to_trash"))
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
                                onUpdateSearchParams(props.data.meta.page.previousPage!)

                            }}>
                                {appDirection === "rtl" ? <IoIosArrowForward /> : <IoIosArrowBack />}

                            </Button>
                            <Button variant={"outline"} onClick={() => {
                                onUpdateSearchParams(props.data.meta.page.nextPage!)
                            }} disabled={!props.data?.meta.page.hasNext}>
                                {appDirection === "rtl" ? <IoIosArrowBack /> : <IoIosArrowForward />}
                            </Button>
                        </TableCell>
                    </TableRow>
                </TableFooter>
            </Table>
        </div>
    )
}
