import { TrashIcon } from '@heroicons/react/24/outline'
import { zodResolver } from '@hookform/resolvers/zod'
import React, { useCallback, useMemo, useState } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { IRegisterData } from '../register'
import { isPersianCharactersOnly, persianCharacterAllowed } from '@/components/util/helper-functions'


export interface IJobRecordProps {
    onSubmit: (data: TFormJobRecord[] | undefined) => void;
    onStepBack: () => void;
    defaultValue: IRegisterData;
}

const form_schema = z.object({
    company_name: z.string().min(1, "").superRefine((val, ctx) => {
        if (!isPersianCharactersOnly(val)) {
            ctx.addIssue({
                code: z.ZodIssueCode.custom,
                message: "لطفا اطلاعات خود را به زبان فارسی وارد کنید",
            })
        }
    }),
    position: z.string().min(1, "").superRefine((val, ctx) => {
        if (!isPersianCharactersOnly(val)) {
            ctx.addIssue({
                code: z.ZodIssueCode.custom,
                message: "لطفا اطلاعات خود را به زبان فارسی وارد کنید",
            })
        }
    }),
    started_year: z.coerce.number(),
    ended_year: z.coerce.number(),
    termination_reason: z.string().min(1, "").superRefine((val, ctx) => {
        if (!isPersianCharactersOnly(val)) {
            ctx.addIssue({
                code: z.ZodIssueCode.custom,
                message: "لطفا اطلاعات خود را به زبان فارسی وارد کنید",
            })
        }
    }),
    description: z.string().optional().superRefine((val, ctx) => {
        if (val && !isPersianCharactersOnly(val)) {
            ctx.addIssue({
                code: z.ZodIssueCode.custom,
                message: "لطفا اطلاعات خود را به زبان فارسی وارد کنید",
            })
        }
    }),
    noWorkExperience: z.boolean().default(false).optional()
})

export type TFormJobRecord = z.infer<typeof form_schema>

export default function JobRecord({ onSubmit, onStepBack, defaultValue }: IJobRecordProps) {
    const [jobRecordList, setJobRecordList] = useState<TFormJobRecord[]>(defaultValue.job_record || [])
    const [noWorkExperience, setNoWorkExperience] = useState<boolean>(false)
    const { handleSubmit, register, formState: { errors }, reset, watch } = useForm<TFormJobRecord>({
        resolver: zodResolver(form_schema)
    })
    const hasWorkExperience = watch("noWorkExperience")
    console.log("hasWorkExperience : ", hasWorkExperience)
    const onUpdateRegisterData = useCallback(() => {

        onSubmit(hasWorkExperience ? undefined : jobRecordList)
    }, [onSubmit, hasWorkExperience, jobRecordList])

    const onDeleteJobRecord = useCallback((index: number) => {
        setJobRecordList((prev) => {
            const temp = [...prev]
            temp.splice(index, 1)
            return temp;
        })
    }, [])

    const onUpdateJobRecordList = useCallback((data: TFormJobRecord) => {
        setJobRecordList((prev) => {
            const temp = [...prev];
            temp.push(data);
            return temp;
        })
    }, [])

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
                                            نام شرکت / موسسه
                                        </th>
                                        <th scope="col" className="px-3 py-3.5 text-center text-sm font-semibold text-gray-900">
                                            آخرین سمت
                                        </th>
                                        <th scope="col" className="px-3 py-3.5 text-center text-sm font-semibold text-gray-900">
                                            سال شروع
                                        </th>
                                        <th scope="col" className="px-3 py-3.5 text-center text-sm font-semibold text-gray-900">
                                            سال پایان
                                        </th>
                                        <th scope="col" className="px-3 py-3.5 text-center text-sm font-semibold text-gray-900">
                                            علت قطع همکاری
                                        </th>
                                        <th scope="col" className="relative py-3.5 pl-3 pr-4 sm:pr-0">
                                            <TrashIcon className='w-6 h-6' />
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-200">

                                    {jobRecordList.map((job, index) => (
                                        <tr key={`certificateDetail-${index}`}>
                                            <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-0 text-center">{job.company_name}</td>
                                            <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 text-center">{job.position}</td>
                                            <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 text-center">{job.started_year}</td>
                                            <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 text-center">{job.ended_year}</td>
                                            <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 text-center">{job.termination_reason}</td>
                                            <td className="relative whitespace-nowrap py-4 pl-3 pr-4 text-sm font-medium sm:pr-0 text-center">
                                                <span onClick={() => onDeleteJobRecord(index)} className="text-indigo-600 hover:text-indigo-900">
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
            <form onSubmit={handleSubmit(onUpdateJobRecordList)}>
                <div className='flex items-center gap-2 my-5'>
                    <label htmlFor="noWorkExperience" className="block text-sm font-medium leading-6 text-gray-900">
                        هیچ گونه سابقه کاری ندارم
                    </label>
                    <input
                        id='noWorkExperience'
                        {...register("noWorkExperience")}
                        type="checkbox"
                        className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-600"

                    />
                </div>
                <div className='grid grid-cols-3 gap-3 max-md:grid-cols-2 max-sm:grid-cols-1'>
                    <div className="">
                        <label htmlFor="company_name" className="block text-sm font-medium leading-6 text-gray-900">
                            نام شرکت / موسسه
                        </label>
                        <div className="mt-2">
                            <div className="flex rounded-md shadow-sm ring-1 ring-inset ring-gray-300 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-600 sm:max-w-md">
                                <input
                                    {...register("company_name")}
                                    id="company_name"
                                    // onInput={persianCharacterAllowed}
                                    className="block flex-1 border-0 bg-transparent py-1.5 pr-1 text-gray-900 placeholder:text-gray-400 focus:ring-0 sm:text-sm sm:leading-6"
                                    placeholder="نام شرکت / موسسه"
                                />
                            </div>
                        </div>
                        {errors.company_name && (
                            <span className="text-red-500">
                                {errors.company_name.message}
                            </span>
                        )}
                    </div>
                    <div className="">
                        <label htmlFor="position" className="block text-sm font-medium leading-6 text-gray-900">
                            آخرین سمت
                        </label>
                        <div className="mt-2">
                            <div className="flex rounded-md shadow-sm ring-1 ring-inset ring-gray-300 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-600 sm:max-w-md">
                                <input
                                    {...register("position")}
                                    id="position"
                                    // onInput={persianCharacterAllowed}
                                    className="block flex-1 border-0 bg-transparent py-1.5 pr-1 text-gray-900 placeholder:text-gray-400 focus:ring-0 sm:text-sm sm:leading-6"
                                    placeholder="آخرین سمت"
                                />
                            </div>
                        </div>
                        {errors.position && (
                            <span className="text-red-500">
                                {errors.position.message}
                            </span>
                        )}
                    </div>
                    <div className="">
                        <label htmlFor="started_year" className="block text-sm font-medium leading-6 text-gray-900">
                            سال شروع
                        </label>
                        <div className="mt-2">
                            <div className="flex rounded-md shadow-sm ring-1 ring-inset ring-gray-300 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-600 sm:max-w-md">
                                <input
                                    {...register("started_year")}
                                    id="started_year"
                                    type='number'
                                    className="block flex-1 border-0 bg-transparent py-1.5 pr-1 text-gray-900 placeholder:text-gray-400 focus:ring-0 sm:text-sm sm:leading-6"
                                    placeholder="سال شروع"
                                />
                            </div>
                        </div>
                        {errors.started_year && (
                            <span className="text-red-500">
                                {errors.started_year.message}
                            </span>
                        )}
                    </div>
                    <div className="">
                        <label htmlFor="ended_year" className="block text-sm font-medium leading-6 text-gray-900">
                            سال پایان
                        </label>
                        <div className="mt-2">
                            <div className="flex rounded-md shadow-sm ring-1 ring-inset ring-gray-300 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-600 sm:max-w-md">
                                <input
                                    {...register("ended_year", { pattern: /^\d+$/ })}
                                    type='number'
                                    id="ended_year"
                                    className="block flex-1 border-0 bg-transparent py-1.5 pr-1 text-gray-900 placeholder:text-gray-400 focus:ring-0 sm:text-sm sm:leading-6"
                                    placeholder="سال پایان"
                                />
                            </div>
                        </div>
                        {errors.ended_year && (
                            <span className="text-red-500">
                                {errors.ended_year.message}
                            </span>
                        )}
                    </div>
                    <div className="">
                        <label htmlFor="termination_reason" className="block text-sm font-medium leading-6 text-gray-900">
                            علت قطع همکاری
                        </label>
                        <div className="mt-2">
                            <div className="flex rounded-md shadow-sm ring-1 ring-inset ring-gray-300 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-600 sm:max-w-md">
                                <input
                                    {...register("termination_reason")}
                                    id="termination_reason"
                                    // onInput={persianCharacterAllowed}
                                    className="block flex-1 border-0 bg-transparent py-1.5 pr-1 text-gray-900 placeholder:text-gray-400 focus:ring-0 sm:text-sm sm:leading-6"
                                    placeholder="علت قطع همکاری"
                                />
                            </div>
                        </div>
                        {errors.termination_reason && (
                            <span className="text-red-500">
                                {errors.termination_reason.message}
                            </span>
                        )}
                    </div>
                    <div className="">
                        <label htmlFor="description" className="block text-sm font-medium leading-6 text-gray-900">
                            توضیحات
                        </label>
                        <div className="mt-2">
                            <div className="flex rounded-md shadow-sm ring-1 ring-inset ring-gray-300 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-600 sm:max-w-md">
                                <textarea
                                    {...register("description")}
                                    id="description"
                                    // onInput={persianCharacterAllowed}
                                    className="block flex-1 border-0 bg-transparent py-1.5 pr-1 text-gray-900 placeholder:text-gray-400 focus:ring-0 sm:text-sm sm:leading-6"
                                    placeholder="توضیحات"
                                />
                            </div>
                        </div>
                        {errors.description && (
                            <span className="text-red-500">
                                {errors.description.message}
                            </span>
                        )}
                    </div>
                </div>
                <div className="self-end">
                    <button type='submit' className='text-indigo-700 hover:text-indigo-900 font-semibold transition-colors duration-300 !cursor-pointer'>افزودن</button>
                </div>
            </form>
            <div className="w-full flex justify-center mt-5 gap-2">

                <button
                    type='button'
                    onClick={onStepBack}
                    className="rounded-md bg-indigo-500 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
                >
                    قبلی
                </button>
                <button
                    onClick={onUpdateRegisterData}
                    className={`rounded-md bg-indigo-600 px-3 py-2 text-sm font-semibold text-white shadow-sm  
                    focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600
                    ${hasWorkExperience ? "bg-indigo-600 hover:bg-indigo-500" : jobRecordList.length === 0 ? "bg-gray-200" : "bg-indigo-600 hover:bg-indigo-500"}`}
                    disabled={hasWorkExperience ? false : jobRecordList.length === 0 ? true : false}
                >
                    بعدی
                </button>
            </div>
        </div>
    )
}
