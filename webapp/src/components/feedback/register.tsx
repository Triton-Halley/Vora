"use client"
import { zodResolver } from '@hookform/resolvers/zod'
import { useRouter } from 'next/navigation'
import React, { useCallback, useState } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { isPersianCharactersOnly } from '../util/helper-functions'
import { useCreateFeedbackRequest } from '@/hooks/api-hooks/useFeedback'
import { useDeleteAttachmentMutation, useUploadAttachmentMutation } from '@/hooks/api-hooks/useAttachment'
import { TGetAttachmentResponse } from '@/services/api/attachment-api'
import { toast } from 'sonner'
import { Sent } from '@/assets/svg'

const form_schema = z.object({
    firstname: z.string().min(1, "فیلد نام ضرروری است").superRefine((val, ctx) => {
        if (!isPersianCharactersOnly(val)) {
            ctx.addIssue({
                code: z.ZodIssueCode.custom,
                message: "لطفا اطلاعات خود را به زبان فارسی وارد کنید",
            })
        }
    }),
    lastname: z.string().min(1, "فیلد نام خانوادگی ضرروری است").superRefine((val, ctx) => {
        if (!isPersianCharactersOnly(val)) {
            ctx.addIssue({
                code: z.ZodIssueCode.custom,
                message: "لطفا اطلاعات خود را به زبان فارسی وارد کنید",
            })
        }
    }),
    phone: z.coerce.string().min(1, "فیلد شماره تلفن ضرروری است"),
    email: z.string().optional(),
    message: z.string().min(1, "فیلد پیام ضرروری است").superRefine((val, ctx) => {
        if (!isPersianCharactersOnly(val)) {
            ctx.addIssue({
                code: z.ZodIssueCode.custom,
                message: "لطفا اطلاعات خود را به زبان فارسی وارد کنید",
            })
        }
    }),
})
export type TFormRegisterFeedback = z.infer<typeof form_schema>

export default function RegisterFeedback() {
    const [uploadedAsset, setUploadedAsset] = useState<TGetAttachmentResponse | undefined>(undefined)

    const [showSuccessMessage, setShowSuccessMessage] = useState<boolean>(false)
    const router = useRouter();
    const { handleSubmit, register, formState: { errors }, reset } = useForm<TFormRegisterFeedback>({
        resolver: zodResolver(form_schema)
    })
    const { mutateAsync: create_request } = useCreateFeedbackRequest()
    const { mutateAsync: upload_attachment, isPending: isPending_upload } = useUploadAttachmentMutation();
    const { mutateAsync: delete_attachment } = useDeleteAttachmentMutation()
    const onSubmit = useCallback((data: TFormRegisterFeedback) => {

        create_request({
            feedback: {
                ...data,
                attachment_id: uploadedAsset ? uploadedAsset.id : 0,

            }
        }, {
            onError(error) {
                // console.log("create_feedback_request Error ->", error)
            },
            onSuccess() {
                setShowSuccessMessage(true)
                setTimeout(() => {
                    reset()
                    router.push("/feedback")
                    setShowSuccessMessage(false)
                }, 4000)
            },
        })
    }, [reset, router, uploadedAsset, create_request])


    const onUploadAsset = useCallback((asset: File) => {
        if (uploadedAsset) {
            delete_attachment({ attachment_id: uploadedAsset.id }, {
                onError() {
                    toast.error("خطا در حذف عکس")
                },
                onSuccess() {
                    setUploadedAsset(undefined)
                    upload_attachment({
                        attachment: {
                            file: asset
                        }
                    }, {
                        onError() {
                            toast.error("خطا در آپلود عکس")
                        },
                        onSuccess(data) {
                            setUploadedAsset(data);
                        },
                    })
                },
            })
        }
        else {
            upload_attachment({
                attachment: {
                    file: asset
                }
            }, {
                onError() {
                    toast.error("خطا در آپلود عکس")
                },
                onSuccess(data) {
                    setUploadedAsset(data);
                },
            })
        }
    }, [uploadedAsset, upload_attachment, delete_attachment])


    return (
        <div className='my-10 w-full flex justify-center items-center'>
            {showSuccessMessage ? <>
                <div className='flex flex-col items-center justify-center gap-5'>
                    <Sent className="w-32 h-32" />
                    <p className='text-2xl'>پیام شما با موفقیت ارسال شد</p>
                </div>
            </> : (<>
                <form onSubmit={handleSubmit(onSubmit)} className='w-10/12'>
                    <div className='grid grid-cols-3 gap-5 max-md:grid-cols-2 max-sm:grid-cols-1'>
                        <div className="">
                            <label htmlFor="firstname" className="block text-sm font-medium leading-6 text-gray-900">
                                نام
                            </label>
                            <div className="mt-2">
                                <div className="flex rounded-md shadow-sm ring-1 ring-inset ring-gray-300 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-600 sm:max-w-md">
                                    <input
                                        {...register("firstname")}
                                        id="firstname"
                                        // onInput={persianCharacterAllowed}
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
                                        // onInput={persianCharacterAllowed}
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
                                        {...register("phone")}
                                        id="phonenumber"
                                        type='tel'
                                        className="block outline-none flex-1 border-0 bg-transparent py-1.5 pr-1 text-gray-900 placeholder:text-gray-400 focus:ring-0 sm:text-sm sm:leading-6"
                                        placeholder="شماره تلفن همراه"
                                    />
                                </div>
                            </div>
                            {errors.phone && (
                                <span className="text-red-500">
                                    {errors.phone.message}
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
                                        // onInput={persianCharacterAllowed}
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
                                        id="asset"
                                        type='file'
                                        accept='image/*'
                                        multiple={false}
                                        onChange={(e) => {
                                            if (e.target.files?.length && e.target.files?.length > 0) {
                                                onUploadAsset(e.target.files[0]);
                                            }
                                        }}
                                        className="block flex-1 border-0 bg-transparent py-1.5 pr-1 text-gray-900 outline-none placeholder:text-gray-400 focus:ring-0 sm:text-sm sm:leading-6"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="w-full flex justify-center mt-5 gap-2">
                        <button
                            type='submit'
                            className={`rounded-md bg-indigo-600 px-3 py-2 text-sm font-semibold text-white shadow-sm  
    focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600
    `}
                            disabled={isPending_upload}
                        >
                            ثبت
                        </button>
                    </div>
                </form></>)}

        </div>
    )
}
