import { zodResolver } from '@hookform/resolvers/zod';
import React from 'react'
import { useForm } from 'react-hook-form';
import { z } from 'zod';

export interface IEducationProfileProps {
    onSubmit: (data: TFormEducationProfile) => void
}

export const form_schema = z.object({
    degree: z.enum(["زیر دیپلم", "دیپلم", "دانشجو", "کاردانی", "کارشناسی", "کارشناسی ارشد", "دکتر"]),
    field: z.string(),
    university: z.string(),
    startedYear: z.number(),
    endYear: z.number(),
    grade: z.number(),
    description: z.string(),
    certificate: z.instanceof(File)
})

export type TFormEducationProfile = z.infer<typeof form_schema>;

export default function EducationProfile({ onSubmit }: IEducationProfileProps) {

    const { handleSubmit, register, formState: { errors } } = useForm<TFormEducationProfile>({
        resolver: zodResolver(form_schema)
    })

    return (
        <div>
            <div></div>
            <form onSubmit={handleSubmit(onSubmit)}>
                <div>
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
                                    className="block flex-1 border-0 bg-transparent py-1.5 pr-1 text-gray-900 placeholder:text-gray-400 focus:ring-0 sm:text-sm sm:leading-6"
                                    placeholder="سال شروع"
                                />
                            </div>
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
                                    className="block flex-1 border-0 bg-transparent py-1.5 pr-1 text-gray-900 placeholder:text-gray-400 focus:ring-0 sm:text-sm sm:leading-6"
                                    placeholder="سال پایان"
                                />
                            </div>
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
                                    className="block flex-1 border-0 bg-transparent py-1.5 pr-1 text-gray-900 placeholder:text-gray-400 focus:ring-0 sm:text-sm sm:leading-6"
                                    placeholder="معدل"
                                />
                            </div>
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
                        </div>
                    </div>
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
                                    className="block flex-1 border-0 bg-transparent py-1.5 pr-1 text-gray-900 placeholder:text-gray-400 focus:ring-0 sm:text-sm sm:leading-6"
                                    placeholder="مدرک تحصیلی"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </form>
        </div>
    )
}
