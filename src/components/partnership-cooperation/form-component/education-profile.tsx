import { zodResolver } from '@hookform/resolvers/zod';
import React, { useCallback, useRef, useState } from 'react'
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { IRegisterData } from '../register';
import { TrashIcon } from "@heroicons/react/24/outline"
export interface IEducationProfileProps {
    onSubmit: (data: IFormEducationProfile[]) => void;
    onStepBack: () => void;
    defaultValue: IRegisterData;
}

export const form_schema = z.object({
    degree: z.enum(["زیر دیپلم", "دیپلم", "دانشجو", "کاردانی", "کارشناسی", "کارشناسی ارشد", "دکتر"]),
    field: z.string(),
    university: z.string(),
    startedYear: z.string(),
    endYear: z.string(),
    grade: z.string(),
    description: z.string(),
    certificate: z.instanceof(FileList).optional()

})

export type TFormEducationProfile = z.infer<typeof form_schema>;

export interface IFormEducationProfile {
    degree: "زیر دیپلم" | "دیپلم" | "دانشجو" | "کاردانی" | "کارشناسی" | "کارشناسی ارشد" | "دکتر";
    field: string;
    university: string;
    startedYear: number;
    endYear: number;
    grade: number;
    description: string;
    certificate: FileList | undefined;
}

export default function EducationProfile({ onSubmit, onStepBack , defaultValue }: IEducationProfileProps) {
    const [certificateDetail, setCertificateDetail] = useState<TFormEducationProfile[]>([])
    const { handleSubmit, register, formState: { errors }, reset } = useForm<TFormEducationProfile>({
        resolver: zodResolver(form_schema)
    })
    const [certificateDoc, setCertificateDoc] = useState<FileList | undefined>(undefined)
    const [certificateDocError, setCertificateDocError] = useState<string | undefined>(undefined)
    const onupdateRegisterState = useCallback(() => {
        onSubmit(certificateDetail as unknown as IFormEducationProfile[])
    }, [certificateDetail, onSubmit])

    const onUpdateCertificateDetail = useCallback((data: TFormEducationProfile) => {
        setCertificateDetail((prev) => {
            const temp = [...prev];
            temp.push({ ...data, certificate: certificateDoc })
            return temp;
        })
        reset()
    }, [certificateDoc, reset])

    const onDeleteCertificateDetail = useCallback((index: number) => {
        setCertificateDetail((prev) => {
            const temp = [...prev];
            temp.splice(index, 1)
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
                                            مقطع تحصیلی
                                        </th>
                                        <th scope="col" className="px-3 py-3.5 text-center text-sm font-semibold text-gray-900">
                                            رشته تحصیلی
                                        </th>
                                        <th scope="col" className="px-3 py-3.5 text-center text-sm font-semibold text-gray-900">
                                            دانشگاه/موسسه
                                        </th>
                                        <th scope="col" className="px-3 py-3.5 text-center text-sm font-semibold text-gray-900">
                                            سال شروع
                                        </th>
                                        <th scope="col" className="px-3 py-3.5 text-center text-sm font-semibold text-gray-900">
                                            سال پایان
                                        </th>
                                        <th scope="col" className="px-3 py-3.5 text-center text-sm font-semibold text-gray-900">
                                            معدل
                                        </th>
                                        <th scope="col" className="relative py-3.5 pl-3 pr-4 sm:pr-0">
                                            <TrashIcon className='w-6 h-6' />
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-200">

                                    {certificateDetail.map((certificate, index) => (
                                        <tr key={`certificateDetail-${index}`}>
                                            <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-0 text-center">{certificate.degree}</td>
                                            <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 text-center">{certificate.field}</td>
                                            <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 text-center">{certificate.university}</td>
                                            <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 text-center">{certificate.startedYear}</td>
                                            <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 text-center">{certificate.endYear}</td>
                                            <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 text-center">{certificate.grade}</td>
                                            <td className="relative whitespace-nowrap py-4 pl-3 pr-4 text-right text-sm font-medium sm:pr-0 text-center">
                                                <span onClick={() => onDeleteCertificateDetail(index)} className="text-indigo-600 hover:text-indigo-900">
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
            <form onSubmit={handleSubmit(onUpdateCertificateDetail)}>
                <div className='grid grid-cols-3 gap-5'>
                    <div>
                        <label
                            htmlFor="degree"
                            className="block text-sm font-medium leading-6 text-gray-900"
                        >
                            مقطع تحصیلی
                        </label>
                        <div className="mt-2">
                            <select
                                {...register("degree")}
                                id="degree"
                                className="block w-full rounded-md border-0 py-1.5 px-1.5 text-gray-900 shadow-sm ring-1
          ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:max-w-xs sm:text-sm sm:leading-6"
                            >
                                <option value={"زیر دیپلم"}>زیر دیپلم</option>
                                <option value={"دیپلم"}>دیپلم</option>
                                <option value={"دانشجو"}>دانشجو</option>
                                <option value={"کاردانی"}>کاردانی</option>
                                <option value={"کارشناسی"}>کارشناسی</option>
                                <option value={"کارشناسی ارشد"}>کارشناسی ارشد</option>
                                <option value={"دکتر"}>دکتر</option>
                            </select>
                            {errors.degree && (
                                <span className="text-red-500">
                                    {errors.degree.message}
                                </span>
                            )}
                        </div>
                    </div>
                    <div className="">
                        <label htmlFor="field" className="block text-sm font-medium leading-6 text-gray-900">
                            رشته تحصیلی
                        </label>
                        <div className="mt-2">
                            <div className="flex rounded-md shadow-sm ring-1 ring-inset ring-gray-300 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-600 sm:max-w-md">
                                <input
                                    {...register("field")}
                                    id="field"
                                    className="block flex-1 border-0 bg-transparent py-1.5 pr-1 text-gray-900 placeholder:text-gray-400 focus:ring-0 sm:text-sm sm:leading-6"
                                    placeholder="رشته تحصیلی"
                                />
                            </div>
                        </div>
                        {errors.field && (
                            <span className="text-red-500">
                                {errors.field.message}
                            </span>
                        )}
                    </div>
                    <div className="">
                        <label htmlFor="university" className="block text-sm font-medium leading-6 text-gray-900">
                            دانشگاه/موسسه
                        </label>
                        <div className="mt-2">
                            <div className="flex rounded-md shadow-sm ring-1 ring-inset ring-gray-300 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-600 sm:max-w-md">
                                <input
                                    {...register("university")}
                                    id="university"
                                    className="block flex-1 border-0 bg-transparent py-1.5 pr-1 text-gray-900 placeholder:text-gray-400 focus:ring-0 sm:text-sm sm:leading-6"
                                    placeholder="دانشگاه/موسسه"
                                />
                            </div>
                            {errors.university && (
                                <span className="text-red-500">
                                    {errors.university.message}
                                </span>
                            )}
                        </div>
                    </div>
                    <div className="">
                        <label htmlFor="startedYear" className="block text-sm font-medium leading-6 text-gray-900">
                            سال شروع
                        </label>
                        <div className="mt-2">
                            <div className="flex rounded-md shadow-sm ring-1 ring-inset ring-gray-300 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-600 sm:max-w-md">
                                <input
                                    {...register("startedYear")}
                                    id="startedYear"
                                    type='number'
                                    className="block flex-1 border-0 bg-transparent py-1.5 pr-1 text-gray-900 placeholder:text-gray-400 focus:ring-0 sm:text-sm sm:leading-6"
                                    placeholder="سال شروع"
                                />
                            </div>
                            {errors.startedYear && (
                                <span className="text-red-500">
                                    {errors.startedYear.message}
                                </span>
                            )}
                        </div>
                    </div>
                    <div className="">
                        <label htmlFor="endYear" className="block text-sm font-medium leading-6 text-gray-900">
                            سال پایان
                        </label>
                        <div className="mt-2">
                            <div className="flex rounded-md shadow-sm ring-1 ring-inset ring-gray-300 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-600 sm:max-w-md">
                                <input
                                    {...register("endYear")}
                                    id="endYear"
                                    type='number'
                                    className="block flex-1 border-0 bg-transparent py-1.5 pr-1 text-gray-900 placeholder:text-gray-400 focus:ring-0 sm:text-sm sm:leading-6"
                                    placeholder="سال پایان"
                                />
                            </div>
                            {errors.endYear && (
                                <span className="text-red-500">
                                    {errors.endYear.message}
                                </span>
                            )}
                        </div>
                    </div>
                    <div className="">
                        <label htmlFor="grade" className="block text-sm font-medium leading-6 text-gray-900">
                            معدل
                        </label>
                        <div className="mt-2">
                            <div className="flex rounded-md shadow-sm ring-1 ring-inset ring-gray-300 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-600 sm:max-w-md">
                                <input
                                    {...register("grade")}
                                    id="grade"
                                    type='number'
                                    max={20}
                                    className="block flex-1 border-0 bg-transparent py-1.5 pr-1 text-gray-900 placeholder:text-gray-400 focus:ring-0 sm:text-sm sm:leading-6"
                                    placeholder="معدل"
                                />
                            </div>
                            {errors.grade && (
                                <span className="text-red-500">
                                    {errors.grade.message}
                                </span>
                            )}
                        </div>
                    </div>
                    <div className="">
                        <label htmlFor="description" className="block text-sm font-medium leading-6 text-gray-900">
                            توضیحات
                        </label>
                        <div className="mt-2">
                            <div className="flex rounded-md shadow-sm ring-1 ring-inset ring-gray-300 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-600 sm:max-w-md">
                                <input
                                    {...register("description")}
                                    id="description"
                                    className="block flex-1 border-0 bg-transparent py-1.5 pr-1 text-gray-900 placeholder:text-gray-400 focus:ring-0 sm:text-sm sm:leading-6"
                                    placeholder="توضیحات"
                                />
                            </div>
                            {errors.description && (
                                <span className="text-red-500">
                                    {errors.description.message}
                                </span>
                            )}
                        </div>
                    </div>


                    <div className="self-end">
                        <button className='text-indigo-700 hover:text-indigo-900 font-semibold transition-colors duration-300 !cursor-pointer'>افزودن</button>
                    </div>
                </div>
            </form >
            <div className="">
                <label htmlFor="certificate" className="block text-sm font-medium leading-6 text-gray-900">
                    مدرک تحصیلی
                </label>
                <div className="mt-2">
                    <div className="flex rounded-md shadow-sm ring-1 ring-inset ring-gray-300 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-600 sm:max-w-md">
                        <input
                            {...register("certificate")}
                            id="certificate"
                            type='file'
                            accept='image/*, .pdf'
                            className="block flex-1 border-0 bg-transparent py-1.5 pr-1 text-gray-900 placeholder:text-gray-400 focus:ring-0 sm:text-sm sm:leading-6"
                            placeholder="مدرک تحصیلی"
                            onChange={(e) => {
                                if (e.target.files) {
                                    setCertificateDoc(e.target.files)
                                }
                            }}
                        />
                    </div>
                    {certificateDocError && (
                        <span className="text-red-500">
                            {certificateDocError}
                        </span>
                    )}
                </div>
            </div>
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
                    onClick={onupdateRegisterState}
                    className={`rounded-md bg-indigo-600 px-3 py-2 text-sm font-semibold text-white shadow-sm  
                    focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600
                    ${certificateDetail.length === 0 ? "bg-gray-200 " : "bg-indigo-600 hover:bg-indigo-500"}`}
                    disabled={certificateDetail.length === 0}
                >
                    بعدی
                </button>
            </div>
        </div >
    )
}
