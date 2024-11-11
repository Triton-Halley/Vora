import React, { useMemo } from 'react'
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { IRegisterData } from '../register';
import { useGetAllStocksQuery } from '@/hooks/api-hooks/useStocks';

export interface IRequestedStockProps {
  onSubmit: (data: TRequestedStock) => void;
  onStepBack: () => void;
  defaultValue: IRegisterData;
}




export const form_schema = z.object({
  stock_type: z.string(),
  stock_value: z.coerce.number().max(10).min(1)
})

export type TRequestedStock = z.infer<typeof form_schema>;

export default function RequestedStock({ onSubmit, onStepBack, defaultValue }: IRequestedStockProps) {
  const { data: stocks, status } = useGetAllStocksQuery()
  const defaultValue_form: TRequestedStock = useMemo(() => ({ ...defaultValue.requested_stock }), [defaultValue])
  const { handleSubmit, register, formState: { errors }, reset, watch } = useForm<TRequestedStock>({
    resolver: zodResolver(form_schema),
    defaultValues: defaultValue_form
  })
  const stock_type = watch("stock_type")
  return (
    <div>
      {status === "success" && <>
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className='grid grid-cols-2 gap-5 max-sm:grid-cols-1'>
            <div>
              <label
                htmlFor="stock_type"
                className="block text-sm font-medium leading-6 text-gray-900"
              >
                نوع سهام
              </label>
              <div className="mt-2">
                <select
                  {...register("stock_type")}
                  id="stock_type"
                  className="block w-full rounded-md border-0 py-1.5 px-1.5 text-gray-900 shadow-sm ring-1
          ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:max-w-xs sm:text-sm sm:leading-6"
                >
                  {stocks.map((stock) => (
                    <option key={`type-${stock.id}`} value={stock.stock_name}>{stock.stock_name}</option>
                  ))}
                </select>
                {errors.stock_type && (
                  <span className="text-red-500">
                    {errors.stock_type.message}
                  </span>
                )}
              </div>
            </div>
            <div className="">
              <label htmlFor="stock_value" className="block text-sm font-medium leading-6 text-gray-900">
                مقدار سهام (مقدار سهم باقی مانده از سهام {stock_type} برار بر است با {stocks.find((s) => s.stock_name === stock_type)?.stock_value})
              </label>
              <div className="mt-2">
                <div className="flex rounded-md shadow-sm ring-1 ring-inset ring-gray-300 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-600 sm:max-w-md">
                  <input
                    {...register("stock_value")}
                    id="stock_value"
                    type='number'
                    max={stocks.find((s) => s.stock_name === stock_type)?.stock_value}
                    min={1}
                    className="block flex-1 border-0 bg-transparent py-1.5 pr-1 text-gray-900 placeholder:text-gray-400 focus:ring-0 sm:text-sm sm:leading-6"
                    placeholder="مقدار سهام"
                  />
                </div>
              </div>
              {errors.stock_value && (
                <span className="text-red-500">
                  {errors.stock_value.message}
                </span>
              )}
            </div>
          </div>

          <div className="w-full flex justify-center mt-5 gap-2">

            <button
              type="button"
              onClick={onStepBack}
              className="rounded-md bg-indigo-500 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
            >
              قبلی
            </button>
            <button
              type="submit"
              className="rounded-md bg-indigo-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
            >
              بعدی
            </button>
          </div>
        </form></>}

    </div>
  )
}
