import React, { Fragment, useEffect, useState } from 'react'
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
import { useScopedI18n } from '@/lib/i18n/client'
import { FiEdit, FiEdit2 } from "react-icons/fi";
import { AiFillDelete } from "react-icons/ai";
import { MdDeleteOutline } from "react-icons/md";
import Chip from '@/components/ui/chip';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { useGetAllArticle, useMoveArticleToTrashByIdMutation } from '@/hooks/api-hooks/useArticles';
import { Loading } from '@/components/ui/loading';
import { toast } from 'sonner'
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover"



export default function ArticleTable() {
    const scopeT = useScopedI18n("dashboard");
    const [page, setPage] = useState(0);
    const { data: articles, isFetching, refetch } = useGetAllArticle({ page });
    const { mutateAsync: moveToTrash } = useMoveArticleToTrashByIdMutation();
    const [deletePopoverOpen, setDeletePopoverOpen] = useState<{
        row_id: number | null,
        isOpen: boolean
    }>({
        isOpen: false,
        row_id: null
    });

    useEffect(() => {
        if (!isFetching) {
            refetch()
        }
    }, [])
    return (
        <div className='mt-5'>
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>{scopeT("article.table.header.id")}</TableHead>
                        <TableHead>{scopeT("article.table.header.articleName")}</TableHead>
                        <TableHead>{scopeT("article.table.header.author")}</TableHead>
                        <TableHead>{scopeT("article.table.header.category")}</TableHead>
                        <TableHead>{scopeT("article.table.header.status")}</TableHead>
                        <TableHead>{scopeT("article.table.header.summery")}</TableHead>
                        <TableHead>{scopeT("article.table.header.readingTime")}</TableHead>
                        <TableHead>{scopeT("article.table.header.tags")}</TableHead>
                        <TableHead>{scopeT("article.table.header.lastUpdate")}</TableHead>
                        <TableHead>{scopeT("article.table.header.dateCreated")}</TableHead>
                        <TableHead align='center'><FiEdit className='text-2xl text-blue-500' /></TableHead>
                        <TableHead align='center'><AiFillDelete className='text-red-500 text-2xl' /></TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {isFetching && <TableRow>
                        <TableCell align='center' colSpan={11}><Loading /></TableCell>
                    </TableRow>}
                    {articles && articles.data.map((article, index) => {
                        return <Fragment key={`article-row-${index}`}>
                            <TableRow>
                                <TableCell>{article.id}</TableCell>
                                <TableCell>{article.title}</TableCell>
                                <TableCell>{article.author.name}</TableCell>
                                <TableCell >{article.category.name}</TableCell>
                                <TableCell>{article.status}</TableCell>
                                <TableCell className='text-ellipsis text-nowrap overflow-hidden max-w-xs'>{article.summery}</TableCell>
                                <TableCell>{article.readingTime}m</TableCell>
                                <TableCell className=' flex items-center gap-1 flex-wrap'>
                                    {article.tags.split(",").map(tag => (<Chip>#{tag}</Chip>))}
                                </TableCell>
                                <TableCell>{new Date(article.update_date).toISOString()}</TableCell>
                                <TableCell>{new Date(article.create_date).toISOString()}</TableCell>
                                <TableCell className='text-center'><Link href={`/dashboard/articles/edit/${article.id}`} className='text-lg'><FiEdit2 /></Link></TableCell>
                                <TableCell className='text-xl'>
                                    <Popover open={deletePopoverOpen.row_id === article.id && deletePopoverOpen.isOpen}>
                                        <PopoverTrigger asChild>
                                            <Button variant="destructive" onClick={() => setDeletePopoverOpen({ row_id: article.id, isOpen: true })}><MdDeleteOutline className='text-xl' /></Button>
                                        </PopoverTrigger>
                                        <PopoverContent className="w-80 bg-white mx-5">
                                            <div>{scopeT("messages.are_you_sure_?")}</div>
                                            <div className='flex gap-2'>
                                                <Button variant={"outline"}>{scopeT("general.popover.cancel")}</Button>
                                                <Button variant={"default"} className='bg-red-500' onClick={async (e) => {
                                                    const response = await moveToTrash({ article_id: article.id });
                                                    refetch();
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
                        <TableCell colSpan={12} align='right' className='w-full'>
                            <Button className='mr-2' variant={"outline"} disabled={!articles?.meta.page.hasPrevious} onClick={() => {
                                setPage((prev) => prev - 1)
                            }}><IoIosArrowBack /></Button>
                            {/* <span>{categories?.pages}</span> */}
                            <Button variant={"outline"} onClick={() => {
                                setPage((prev) => prev + 1)
                            }} disabled={!articles?.meta.page.hasNext}><IoIosArrowForward /></Button>
                            {/* previous */}
                            {/* current page */}
                            {/* of */}
                            {/* total page */}
                            {/* next */}
                        </TableCell>
                    </TableRow>
                </TableFooter>
            </Table>
        </div>
    )
}
