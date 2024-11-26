import { TrashIcon } from '@heroicons/react/24/outline'
import { zodResolver } from '@hookform/resolvers/zod'
import React, { useCallback, useEffect, useState } from 'react'
import { Controller, useForm } from 'react-hook-form'
import { DatePicker } from 'zaman'
import { z } from 'zod'
import { IRegisterData } from '../register'
import { useDeleteAttachmentMutation, useUploadAttachmentMutation } from '@/hooks/api-hooks/useAttachment'
import { TGetAttachmentResponse } from '@/services/api/attachment-api'
import { toast } from 'sonner'
import { isPersianCharactersOnly, persianCharacterAllowed } from '@/components/util/helper-functions'

export interface IRequestedJobProps {
    onSubmit: (data: TFormRequestedJob[]) => void;
    onStepBack: () => void;
    defaultValue: IRegisterData;
}

const job_requested = {
    "پشتیبانی": ["اداری", "امور مالی", "انبار", "انتظامات", "انفورماتیک", "بهبود کیفیت", "بهداشت حرفه ای", "بهداشت محیط",
        "بیمه گری", "پذیرش", "تاسیسات", "تجهیزات پزشکی", "ترخیص", "تغذیه", "تکنسین CSR", "تلفن خانه", "خدمات (کاخداری)",
        "رختشویخانه (لاندری)", "روابط عمومی", "صندوق", "فیلمبرداری", "گازهای طبی", "متصدی پارکینگ", "مدارک پزشکی", "مدیریت",
        "مسئول دفتری", "منابع انسانی", "منشی پشتیبانی", "منشی درمانی", "مهماندار", "سایر"],
    "درمانی": ["پزشک", "تکنسین اتاق عمل", "تکنسین بیهوشی",
        "سرپرستار", "سوپروایزر", "کارشناس اتاق عمل", "کارشناس بیهوشی", "کارشناس پرستاری", "کارشناس مامایی", "کمک بهیار", "سایر"],
    "پاراکلینیک": ["MRI", "آزمایشگاه", "پزشکی هسته ای", "تایپیست", "تصویر برداری", "تکنسین داروئی",
        "داروخانه", "رادیو تراپی", "فیزیوتراپی", "سایر"]
}


const form_schema = z.object({
    job_field: z.enum(["پشتیبانی", "درمانی", "پاراکلینیک"], {
        message: "یک مورد را انتخاب کنید"
    }),
    job_requested: z.enum(["MRI", "آزمایشگاه", "پزشکی هسته ای", "تایپیست", "تصویر برداری", "تکنسین داروئی",
        "داروخانه", "رادیو تراپی", "فیزیوتراپی", "سایر",
        "اداری", "امور مالی", "انبار", "انتظامات", "انفورماتیک", "بهبود کیفیت", "بهداشت حرفه ای", "بهداشت محیط",
        "بیمه گری", "پذیرش", "تاسیسات", "تجهیزات پزشکی", "ترخیص", "تغذیه", "تکنسین CSR", "تلفن خانه", "خدمات (کاخداری)",
        "رختشویخانه (لاندری)", "روابط عمومی", "صندوق", "فیلمبرداری", "گازهای طبی", "متصدی پارکینگ", "مدارک پزشکی", "مدیریت",
        "مسئول دفتری", "منابع انسانی", "منشی پشتیبانی", "منشی درمانی", "مهماندار", "پزشک", "تکنسین اتاق عمل", "تکنسین بیهوشی",
        "سرپرستار", "سوپروایزر", "کارشناس اتاق عمل", "کارشناس بیهوشی", "کارشناس پرستاری", "کارشناس مامایی", "کمک بهیار"], {
        message: "یک مورد را انتخاب کنید"
    }),
    description: z.string().optional().superRefine((val, ctx) => {
        if (val && !isPersianCharactersOnly(val)) {
            ctx.addIssue({
                code: z.ZodIssueCode.custom,
                message: "لطفا اطلاعات خود را به زبان فارسی وارد کنید",
            })
        }
    }),
    job_type: z.enum(["تمام وقت", "پاره وقت"], {
        message: "یک مورد را انتخاب کنید"
    }),
    requested_salary: z.string().optional().superRefine((val, ctx) => {
        if (val && !isPersianCharactersOnly(val)) {
            ctx.addIssue({
                code: z.ZodIssueCode.custom,
                message: "لطفا اطلاعات خود را به زبان فارسی وارد کنید",
            })
        }
    }),

    plan_end: z.object({
        hasPlanEnd: z.boolean(),
        plan_end_code: z.coerce.number().optional(),
        plan_end_date: z.coerce.number().optional(),
        plan_end_certificate: z.instanceof(Object).optional()
    }).optional().superRefine((val, ctx) => {
        if (val) {
            if (val.hasPlanEnd && (val.plan_end_code === undefined || val.plan_end_code <= 0)) {
                ctx.addIssue({
                    code: "custom",
                    message: "کد پایان طرح را وارد بکنید",
                    path: ["plan_end_code"]
                })
            }
            if (val.hasPlanEnd && (val.plan_end_date === undefined || val.plan_end_date <= 0)) {
                ctx.addIssue({
                    code: "custom",
                    message: "تاریخ پایان طرح را وارد بکنید",
                    path: ["plan_end_date"]
                })
            }
        }
    }),
    requested_shift: z.string().optional()
})

export type TFormRequestedJob = z.infer<typeof form_schema>;

export default function RequestedJob({ onSubmit, onStepBack, defaultValue }: IRequestedJobProps) {
    const [jobList, setJobList] = useState<TFormRequestedJob[]>(defaultValue.request_position || [])
    const { mutateAsync: upload_attachment } = useUploadAttachmentMutation();
    const { mutateAsync: delete_attachment } = useDeleteAttachmentMutation();
    const { handleSubmit, register, reset, formState: { errors }, watch, control } = useForm<TFormRequestedJob>({
        resolver: zodResolver(form_schema)
    })
    const [planEndCertificate, setPlanEndCertificate] = useState<TGetAttachmentResponse | undefined>(undefined)
    const [planEndCertificateError, setPlanEndCertificateError] = useState<string | undefined>(undefined)

    const onUpdateRegisterData = useCallback(() => {
        onSubmit(jobList)
    }, [jobList, onSubmit])

    const onAddJobToList = useCallback((data: TFormRequestedJob) => {
        var newJob = {} as TFormRequestedJob
        if (data.plan_end && data.plan_end.hasPlanEnd) {
            if (planEndCertificate) {
                // @ts-ignore
                newJob = { ...data, plan_end: { ...data.plan_end, plan_end_certificate: planEndCertificate } }
            } else {
                setPlanEndCertificateError("مدرک تحصیلی/ پایان طرح را وارد بکنید");
                return;
            }
        } else {

            newJob = { ...data }
        }

        setJobList((prev) => {
            const temp = [...prev];
            temp.push(newJob);
            //  const clone = JSON.parse(JSON.stringify(temp))
            return temp;
        })
        reset()
    }, [planEndCertificate, reset])

    const onDeleteJobFromList = useCallback((index: number) => {
        setJobList((prev) => {
            const temp = [...prev]
            temp.splice(index, 1);
            return temp;
        })
    }, [])

    const requested_job_field = watch("job_field")
    const hasPlanEnd = watch("plan_end.hasPlanEnd")
    const onUploadPlanCertificate = useCallback((certificate: File) => {
        if (planEndCertificate) {
            delete_attachment({ attachment_id: planEndCertificate.id }, {
                onError() {
                    toast.error("خطا در حذف مدرک تحصیلی یا پایان طرح")
                },
                onSuccess() {
                    upload_attachment({ attachment: { file: certificate } }, {
                        onError() {
                            toast.error("خطا در آپلود مدرک تحصیلی یا پایان طرح")
                        },
                        onSuccess(data) {
                            setPlanEndCertificate(data)
                        },
                    })
                },
            })
        } else {
            upload_attachment({ attachment: { file: certificate } }, {
                onError() {
                    toast.error("خطا در آپلود مدرک تحصیلی یا پایان طرح")
                },
                onSuccess(data) {
                    setPlanEndCertificate(data)
                },
            })
        }
    }, [delete_attachment, planEndCertificate, upload_attachment])
    return (
        <div>
            <div className='w-full flex justify-center my-10'>
                <div className="w-full mt-8 flow-root">
                    <div className="-mx-4 -my-2 overflow-x-auto sm:-mx-6 lg:-mx-8">
                        <div className="inline-block min-w-full py-2 align-middle sm:px-6 lg:px-8">
                            <table className="min-w-full divide-y divide-gray-300">
                                <thead>
                                    <tr>
                                        <th scope="col" className="py-3.5 pl-4 pr-3 text-center text-sm font-semibold text-gray-900 sm:pl-0">
                                            رشته شغلی
                                        </th>
                                        <th scope="col" className="px-3 py-3.5 text-center text-sm font-semibold text-gray-900">
                                            شعل درخواستی
                                        </th>
                                        <th scope="col" className="px-3 py-3.5 text-center text-sm font-semibold text-gray-900">
                                            نوع رابطه کاری
                                        </th>
                                        <th scope="col" className="px-3 py-3.5 text-center text-sm font-semibold text-gray-900">
                                            حقوق درخواستی (ریال)
                                        </th>
                                        <th scope="col" className="relative py-3.5 pl-3 pr-4 sm:pr-0">
                                            <TrashIcon className='w-6 h-6' />
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-200">

                                    {jobList.map((job, index) => (
                                        <tr key={`certificateDetail-${index}`}>
                                            <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-0 text-center">{job.job_field}</td>
                                            <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 text-center">{job.job_requested}</td>
                                            <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 text-center">{job.job_type}</td>
                                            <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 text-center">{job.requested_salary}</td>
                                            <td className="relative whitespace-nowrap py-4 pl-3 pr-4 text-sm font-medium sm:pr-0 text-center">
                                                <span onClick={() => onDeleteJobFromList(index)} className="text-indigo-600 hover:text-indigo-900">
                                                    حذف
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
            <div className='border-t border-gray-200 my-5'></div>
            <form onSubmit={handleSubmit(onAddJobToList)}>
                <div className='grid grid-cols-3 gap-5 max-md:grid-cols-2 max-sm:grid-cols-1'>
                    <div>
                        <label
                            htmlFor="job_field"
                            className="block text-sm font-medium leading-6 text-gray-900"
                        >
                            رشته شغلی
                        </label>
                        <div className="mt-2">
                            <select
                                {...register("job_field")}
                                id="job_field"
                                className="block w-full rounded-md border-0 py-1.5 px-1.5 text-gray-900 shadow-sm ring-1
          ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:max-w-xs sm:text-sm sm:leading-6"
                            >
                                <option value={""}>انتخاب ...</option>
                                <option value={"پشتیبانی"}>پشتیبانی</option>
                                <option value={"درمانی"}>درمانی</option>
                                <option value={"پاراکلینیک"}>پاراکلینیک</option>
                            </select>
                            {errors.job_field && (
                                <span className="text-red-500">
                                    {errors.job_field.message}
                                </span>
                            )}
                        </div>
                    </div>
                    <div>
                        <label
                            htmlFor="job_requested"
                            className="block text-sm font-medium leading-6 text-gray-900"
                        >
                            رشته شغلی
                        </label>
                        <div className="mt-2">
                            <select
                                {...register("job_requested")}
                                id="job_requested"
                                className="block w-full rounded-md border-0 py-1.5 px-1.5 text-gray-900 shadow-sm ring-1
          ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:max-w-xs sm:text-sm sm:leading-6"
                            >
                                <option value={""}>انتخاب ...</option>
                                {job_requested[requested_job_field]?.map((job, index) => <option key={job + index} value={job}>{job}</option>)}
                            </select>
                            {errors.job_field && (
                                <span className="text-red-500">
                                    {errors.job_field.message}
                                </span>
                            )}
                        </div>
                    </div>
                    <div className="">
                        <label htmlFor="description" className="block text-sm font-medium leading-6 text-gray-900">
                            توضیحات شغل درخواستی
                        </label>
                        <div className="mt-2">
                            <div className="flex rounded-md shadow-sm ring-1 ring-inset ring-gray-300 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-600 sm:max-w-md">
                                <textarea
                                    {...register("description")}
                                    id="description"
                                    // onInput={persianCharacterAllowed}
                                    className="block flex-1 border-0 bg-transparent py-1.5 pr-1 text-gray-900 placeholder:text-gray-400 focus:ring-0 sm:text-sm sm:leading-6"
                                    placeholder="توضیحات شغل درخواستی"
                                />
                            </div>
                        </div>
                        {errors.description && (
                            <span className="text-red-500">
                                {errors.description.message}
                            </span>
                        )}
                    </div>
                    <div>
                        <label
                            htmlFor="job_type"
                            className="block text-sm font-medium leading-6 text-gray-900"
                        >
                            نوع رابطه کاری
                        </label>
                        <div className="mt-2">
                            <select
                                {...register("job_type")}
                                id="job_type"
                                className="block w-full rounded-md border-0 py-1.5 px-1.5 text-gray-900 shadow-sm ring-1
          ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:max-w-xs sm:text-sm sm:leading-6"
                            >
                                <option value={""}>انتخاب ...</option>
                                <option value={"پاره وقت"}>پاره وقت</option>
                                <option value={"تمام وقت"}>تمام وقت</option>
                            </select>
                            {errors.job_type && (
                                <span className="text-red-500">
                                    {errors.job_type.message}
                                </span>
                            )}
                        </div>
                    </div>

                    <div className="">
                        <label htmlFor="requested_salary" className="block text-sm font-medium leading-6 text-gray-900">

                            حقوق درخواستی(ریال)
                        </label>
                        <div className="mt-2">
                            <div className="flex rounded-md shadow-sm ring-1 ring-inset ring-gray-300 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-600 sm:max-w-md">
                                <input
                                    {...register("requested_salary")}
                                    id="requested_salary"
                                    type='number'
                                    className="block flex-1 border-0 bg-transparent py-1.5 pr-1 text-gray-900 placeholder:text-gray-400 focus:ring-0 sm:text-sm sm:leading-6"
                                    placeholder="
                                    حقوق درخواستی(ریال)"
                                />
                            </div>
                        </div>
                        {errors.requested_salary && (
                            <span className="text-red-500">
                                {errors.requested_salary.message}
                            </span>
                        )}
                    </div>
                    <div className='flex items-center gap-2 my-5'>
                        <label htmlFor="plan_end.hasPlanEnd" className="block text-sm font-medium leading-6 text-gray-900">
                            پایان طرح
                        </label>
                        <input
                            {...register("plan_end.hasPlanEnd")}
                            id='plan_end.hasPlanEnd'
                            type="checkbox"
                            className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-600"
                        />
                    </div>

                    <div className="self-end">
                        <button className='text-indigo-700 hover:text-indigo-900 font-semibold transition-colors duration-300 !cursor-pointer'>افزودن</button>
                    </div>
                </div>
            </form>
            {hasPlanEnd && (<>
                <div className="">
                    <label htmlFor="plan_end.plan_end_code" className="block text-sm font-medium leading-6 text-gray-900">

                        کد پایان طرح
                    </label>
                    <div className="mt-2">
                        <div className="flex rounded-md shadow-sm ring-1 ring-inset ring-gray-300 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-600 sm:max-w-md">
                            <input
                                {...register("plan_end.plan_end_code")}
                                id="plan_end.plan_end_code"
                                type='number'
                                className="block flex-1 border-0 bg-transparent py-1.5 pr-1 text-gray-900 placeholder:text-gray-400 focus:ring-0 sm:text-sm sm:leading-6"
                                placeholder="کد پایان طرح"
                            />
                        </div>
                    </div>
                    {errors.plan_end?.plan_end_code && (
                        <span className="text-red-500">
                            {errors.plan_end.plan_end_code.message}
                        </span>
                    )}
                </div>
                <div className="">
                    <label htmlFor="plan_end.plan_end_date" className="block text-sm font-medium leading-6 text-gray-900">
                        تاریخ پایان طرح
                    </label>
                    <div className="mt-2">
                        <div className="flex rounded-md shadow-sm ring-1 ring-inset ring-gray-300 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-600 sm:max-w-md datepicker-form-component">
                            <Controller
                                name='plan_end.plan_end_date'
                                control={control}
                                render={({ field }) => <DatePicker className='!z-50' {...field} onChange={(date) => field.onChange(date.value.getTime())} />}

                            />
                        </div>
                        {errors.plan_end?.plan_end_date && (
                            <span className="text-red-500">
                                {errors.plan_end.plan_end_date.message}
                            </span>
                        )}
                    </div>
                </div>
                <div className="">
                    <label htmlFor="plan_end.plan_end_certificate" className="block text-sm font-medium leading-6 text-gray-900">
                        مدرک تحصیلی/ پایان طرح
                    </label>
                    <div className="mt-2">
                        <div className="flex rounded-md shadow-sm ring-1 ring-inset ring-gray-300 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-600 sm:max-w-md">
                            <input
                                id="plan_end.plan_end_certificate"
                                type='file'
                                className="block flex-1 border-0 bg-transparent py-1.5 pr-1 text-gray-900 placeholder:text-gray-400 focus:ring-0 sm:text-sm sm:leading-6"
                                placeholder="مدرک تحصیلی/ پایان طرح"
                                multiple={false}
                                onChange={(e) => {
                                    if (e.target.files?.length && e.target.files?.length > 0) {
                                        onUploadPlanCertificate(e.target.files[0])
                                    }
                                }}
                            />
                        </div>
                        {planEndCertificateError && (
                            <span className="text-red-500">
                                {planEndCertificateError}
                            </span>
                        )}
                    </div>
                </div>
            </>)}
            <div className="w-full flex justify-center mt-5 gap-2">

                <button
                    type='button'
                    onClick={onStepBack}
                    className="rounded-md bg-indigo-500 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
                >
                    قبلی
                </button>
                <button
                    type='button'
                    onClick={onUpdateRegisterData}
                    className={`rounded-md bg-indigo-600 px-3 py-2 text-sm font-semibold text-white shadow-sm  
    focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600
    ${jobList.length === 0 ? "bg-gray-200 " : "bg-indigo-600 hover:bg-indigo-500"}`}
                    disabled={jobList.length === 0}
                >
                    بعدی
                </button>
            </div>
        </div>
    )
}
