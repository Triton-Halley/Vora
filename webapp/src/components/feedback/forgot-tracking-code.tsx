"use client"
import { zodResolver } from '@hookform/resolvers/zod'
import Link from 'next/link'
import React, { useCallback } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'

const form_schema = z.object({
    phone: z.coerce.string().min(11, "شماره تلفن همراه  باید 11 رقم باشد ")
})

export type TForgetFeedbackTrackingCode = z.infer<typeof form_schema>


export default function ForgotFeedbackTrackingCode() {

    const { handleSubmit, register, formState: { errors } } = useForm<TForgetFeedbackTrackingCode>({
        resolver: zodResolver(form_schema)
    })

    const onSubmit = useCallback((data: TForgetFeedbackTrackingCode) => {

    }, [])

    return (
        <div className='w-full flex justify-center flex-col items-center'>
            <h1 className='text-xl font-semibold my-10'>فراموشی کد پیگیری</h1>
            <form onSubmit={handleSubmit(onSubmit)} className='w-5/12'>
                <div className='w-full flex justify-center'>
                    <div className='w-5/12'>
                        <label htmlFor="phone" className="block text-sm font-medium leading-6 text-gray-900">
                            شماره تلفن همراه
                        </label>
                        <div className="mt-2">
                            <div className="flex rounded-md shadow-sm ring-1 ring-inset ring-gray-300 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-600 sm:max-w-md">
                                <input
                                    {...register("phone")}
                                    type='number'
                                    id="phone"
                                    className="block outline-none flex-1 border-0 bg-transparent py-1.5 pr-1 text-gray-900 placeholder:text-gray-400 focus:ring-0 sm:text-sm sm:leading-6"
                                />
                            </div>
                            {errors.phone && (
                                <span className="text-red-500">
                                    {errors.phone.message}
                                </span>
                            )}
                        </div>
                    </div>
                </div>
                <div className='w-full flex justify-center my-5'>
                    <Link className='text-blue-500 underline underline-offset-4 hover:text-blue-700 duration-150 transition-colors' href={"/feedback/tracking-request"}>کد پیگیری ام را دارم</Link>
                </div>
                <div className='w-full flex justify-center my-5'>
                    <button
                        type="submit"
                        className="rounded-md bg-indigo-600 px-4 py-2 text-sm 
            font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
                    >
                        نمایش
                    </button>
                </div>
            </form>
        </div>
    )
}
