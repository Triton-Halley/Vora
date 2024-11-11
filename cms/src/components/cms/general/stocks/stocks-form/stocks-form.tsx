"use client"
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { useCreateStockMutation, useUpdateStockMutation } from '@/hooks/api-hooks/useStocks';
import { useScopedI18n } from '@/lib/i18n/client';
import { TGetStockResponse } from '@/services/api/stock-api'
import { zodResolver } from '@hookform/resolvers/zod';
import { usePathname, useRouter } from 'next/navigation';
import React, { useMemo } from 'react'
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { z } from 'zod';

const formSchema = z.object({
    stock_name: z.string().min(1),
    stock_value: z.coerce.number(),
})

export type TStocksForm = z.infer<typeof formSchema>;

export interface IStocksFormProps {
    data?: TGetStockResponse
}

export default function StocksForm(props?: IStocksFormProps) {
    const scopeT = useScopedI18n("dashboard");
    const { mutateAsync: create_stock } = useCreateStockMutation();
    const { mutateAsync: upload_stock } = useUpdateStockMutation();
    const isEditing = usePathname().includes("edit");
    const router = useRouter();
    const defaultValues: TStocksForm = useMemo(() => ({ ...props?.data || {} as TStocksForm }), [props?.data]);
    const form = useForm<TStocksForm>({
        resolver: zodResolver(formSchema),
        defaultValues
    })


    function onSubmit(values: TStocksForm) {
        if (isEditing && props?.data) {
            upload_stock({
                id: props.data.id,
                stock: {
                    stock_name: values.stock_name,
                    stock_value: values.stock_value
                }
            }, {
                onError(error) {
                    toast.error(error.message)
                },
                onSuccess() {
                    toast.success(scopeT("messages.stocks_successfully_updated"))
                    window.location.href = "/dashboard/general-settings/stocks/"
                    // router.replace("/dashboard/general-settings/stocks/");
                },
            })
        } else {
            create_stock({
                stock_name: values.stock_name,
                stock_value: values.stock_value
            }, {
                onError(error) {
                    toast.error(error.message)
                },
                onSuccess() {
                    toast.success(scopeT("messages.stocks_successfully_created"))
                    window.location.href = "/dashboard/general-settings/stocks/"
                    // router.replace("/dashboard/general-settings/stocks/");
                },
            })
        }
    }

    return (
        <div>
            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className='w-full flex flex-col gap-2'>
                    <div className='flex flex-col items-center gap-3'>
                        <FormField control={form.control} name='stock_name' render={({ field }) => (
                            <FormItem className='w-full'>
                                <FormLabel>{scopeT("stocks.form.labels.stock_name")}</FormLabel>
                                <FormControl>
                                    <Input
                                        placeholder={scopeT("stocks.form.labels.stock_name")}
                                        className="resize-none"
                                        {...field}
                                    />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}>
                        </FormField>
                        <FormField control={form.control} name='stock_value' render={({ field }) => (
                            <FormItem className='w-full'>
                                <FormLabel>{scopeT("stocks.form.labels.stock_value")}</FormLabel>
                                <FormControl>
                                    <Input
                                        placeholder={scopeT("stocks.form.labels.stock_value")}
                                        className="resize-none"
                                        {...field}
                                    />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}>
                        </FormField>
                    </div>
                    <div className='mt-2'>
                        <Button variant={"default"} className='bg-[#15161b] text-white' type='submit'>{scopeT("general.submit")}</Button>
                    </div>
                </form>
            </Form>
        </div>
    )
}
