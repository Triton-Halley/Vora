"use client"
import { zodResolver } from '@hookform/resolvers/zod'
import { useRouter } from 'next/navigation'
import React, { useCallback } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'

const form_schema = z.object({
    firstname: z.string().min(1, "فیلد نام ضرروری است"),
    lastname: z.string().min(1, "فیلد نام خانوادگی ضرروری است"),
    phonenumber: z.coerce.string().min(1, "فیلد شماره تلفن ضرروری است"),
    email: z.string().optional(),
    message: z.string().min(1, "فیلد پیام ضرروری است"),
    asset: z.instanceof(FileList).optional()
})
export type TFormRegisterFeedback = z.infer<typeof form_schema>

export default function RegisterFeedback() {

    const router = useRouter();
    const { handleSubmit, register, formState: { errors }, reset } = useForm<TFormRegisterFeedback>({
        resolver: zodResolver(form_schema)
    })

    const onSubmit = useCallback((data: TFormRegisterFeedback) => {

        //Todo

        reset()
        router.push("/feedback")
    }, [reset, router])

    return (
        <div className='my-10 w-full flex justify-center items-center'>
            <form onSubmit={handleSubmit(onSubmit)} className='w-10/12'>
                <div className='grid grid-cols-3 gap-5'>
                    <div className="">
                        <label htmlFor="firstname" className="block text-sm font-medium leading-6 text-gray-900">
                            نام
                        </label>
                        <div className="mt-2">
                            <div className="flex rounded-md shadow-sm ring-1 ring-inset ring-gray-300 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-600 sm:max-w-md">
                                <input
                                    {...register("firstname")}
                                    id="firstname"
                                    className="block flex-1 border-0 outline-none bg-transparent py-1.5 pr-1 text-gray-900 placeholder:text-gray-400 focus:ring-0 sm:text-sm sm:leading-6"
                                    placeholder="نام"
                                />
                            </div>
                        </div>
                        {errors.firstname && (
                            <span className="text-red-500">
                                {errors.firstname.message}
                            </span>
                        )}
                    </div>
                    <div className="">
                        <label htmlFor="lastname" className="block text-sm font-medium leading-6 text-gray-900">
                            نام خانوادگی
                        </label>
                        <div className="mt-2">
                            <div className="flex rounded-md shadow-sm ring-1 ring-inset ring-gray-300 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-600 sm:max-w-md">
                                <input
                                    {...register("lastname")}
                                    id="lastname"
                                    className="block outline-none flex-1 border-0 bg-transparent py-1.5 pr-1 text-gray-900 placeholder:text-gray-400 focus:ring-0 sm:text-sm sm:leading-6"
                                    placeholder="نام خانوادگی"
                                />
                            </div>
                        </div>
                        {errors.lastname && (
                            <span className="text-red-500">
                                {errors.lastname.message}
                            </span>
                        )}
                    </div>
                    <div className="">
                        <label htmlFor="phonenumber" className="block text-sm font-medium leading-6 text-gray-900">
                            شماره تلفن همراه
                        </label>
                        <div className="mt-2">
                            <div className="flex rounded-md shadow-sm ring-1 ring-inset ring-gray-300 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-600 sm:max-w-md">
                                <input
                                    {...register("phonenumber")}
                                    id="phonenumber"
                                    type='tel'
                                    className="block outline-none flex-1 border-0 bg-transparent py-1.5 pr-1 text-gray-900 placeholder:text-gray-400 focus:ring-0 sm:text-sm sm:leading-6"
                                    placeholder="شماره تلفن همراه"
                                />
                            </div>
                        </div>
                        {errors.phonenumber && (
                            <span className="text-red-500">
                                {errors.phonenumber.message}
                            </span>
                        )}
                    </div>
                    <div className="">
                        <label htmlFor="email" className="block text-sm font-medium leading-6 text-gray-900">
                            ایمیل
                        </label>
                        <div className="mt-2">
                            <div className="flex rounded-md shadow-sm ring-1 ring-inset ring-gray-300 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-600 sm:max-w-md">
                                <input
                                    {...register("email")}
                                    id="email"
                                    type='email'
                                    className="block outline-none flex-1 border-0 bg-transparent py-1.5 pr-1 text-gray-900 placeholder:text-gray-400 focus:ring-0 sm:text-sm sm:leading-6"
                                    placeholder="ایمیل"
                                />
                            </div>
                        </div>
                        {errors.email && (
                            <span className="text-red-500">
                                {errors.email.message}
                            </span>
                        )}
                    </div>
                    <div className="">
                        <label htmlFor="message" className="block text-sm font-medium leading-6 text-gray-900">
                            پیام
                        </label>
                        <div className="mt-2">
                            <div className="flex rounded-md shadow-sm ring-1 ring-inset ring-gray-300 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-600 sm:max-w-md">
                                <textarea
                                    {...register("message")}
                                    id="message"
                                    className="block flex-1 border-0 bg-transparent py-1.5 pr-1 text-gray-900 outline-none placeholder:text-gray-400 focus:ring-0 sm:text-sm sm:leading-6"
                                    placeholder="پیام"
                                />
                            </div>
                        </div>
                        {errors.message && (
                            <span className="text-red-500">
                                {errors.message.message}
                            </span>
                        )}
                    </div>
                    <div className="">
                        <label htmlFor="asset" className="block text-sm font-medium leading-6 text-gray-900">
                            عکس
                        </label>
                        <div className="mt-2">
                            <div className="flex rounded-md shadow-sm ring-1 ring-inset ring-gray-300 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-600 sm:max-w-md">
                                <input
                                    {...register("asset")}
                                    id="asset"
                                    type='file'
                                    accept='image/*'
                                    className="block flex-1 border-0 bg-transparent py-1.5 pr-1 text-gray-900 outline-none placeholder:text-gray-400 focus:ring-0 sm:text-sm sm:leading-6"
                                />
                            </div>
                        </div>
                        {errors.asset && (
                            <span className="text-red-500">
                                {errors.asset.message}
                            </span>
                        )}
                    </div>
                </div>
                <div className="w-full flex justify-center mt-5 gap-2">
                    <button
                        type='submit'
                        className={`rounded-md bg-indigo-600 px-3 py-2 text-sm font-semibold text-white shadow-sm  
    focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600
    `}
                    >
                        ثبت
                    </button>
                </div>
            </form>
        </div>
    )
}
