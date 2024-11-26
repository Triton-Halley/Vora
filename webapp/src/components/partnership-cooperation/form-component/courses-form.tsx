import { TrashIcon } from '@heroicons/react/24/outline'
import { zodResolver } from '@hookform/resolvers/zod'
import React, { useCallback, useState } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { IRegisterData } from '../register'
import { isPersianCharactersOnly, persianCharacterAllowed } from '@/components/util/helper-functions'

export interface ICoursesFormProps {
    onSubmit: (data: TFormCoursesForm[]) => void;
    onStepBack: () => void;
    defaultValue: IRegisterData;
}

const form_schema = z.object({
    course_title: z.string().min(1, "فیلد عنوان دوره ضرروری است").superRefine((val, ctx) => {
        if (!isPersianCharactersOnly(val)) {
            ctx.addIssue({
                code: z.ZodIssueCode.custom,
                message: "لطفا اطلاعات خود را به زبان فارسی وارد کنید",
            })
        }
    }),
    organization_name: z.string().min(1, "فیلد نام موسسه ضرروری است").superRefine((val, ctx) => {
        if (!isPersianCharactersOnly(val)) {
            ctx.addIssue({
                code: z.ZodIssueCode.custom,
                message: "لطفا اطلاعات خود را به زبان فارسی وارد کنید",
            })
        }
    }),
    year_of_course: z.coerce.string().min(1, "فیلد سال گذراندن دوره ضرروری است"),
    duration_of_course: z.string().min(1, "فیلد مدت دوره ضرروری است").superRefine((val, ctx) => {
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
    })
})
export type TFormCoursesForm = z.infer<typeof form_schema>
export default function CoursesForm({ onSubmit, onStepBack, defaultValue }: ICoursesFormProps) {
    const [courses, setCourse] = useState<TFormCoursesForm[]>(defaultValue.courses || [])

    const { handleSubmit, register, reset, formState: { errors } } = useForm<TFormCoursesForm>({
        resolver: zodResolver(form_schema)
    })

    const onUpdateRegisterData = useCallback(() => {
        onSubmit(courses);
    }, [courses, onSubmit])

    const onAddCourses = useCallback((data: TFormCoursesForm) => {
        setCourse((prev) => {
            const temp = [...prev];
            temp.push(data)
            return temp;
        })
        reset()
    }, [reset])

    const onDeleteCoursesFromList = useCallback((index: number) => {
        setCourse((prev) => {
            const temp = [...prev]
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
                                            عنوان دوره
                                        </th>
                                        <th scope="col" className="px-3 py-3.5 text-center text-sm font-semibold text-gray-900">
                                            نام موسسه
                                        </th>
                                        <th scope="col" className="px-3 py-3.5 text-center text-sm font-semibold text-gray-900">
                                            سال گذراندن دوره
                                        </th>
                                        <th scope="col" className="px-3 py-3.5 text-center text-sm font-semibold text-gray-900">
                                            مدت دوره
                                        </th>
                                        <th scope="col" className="relative py-3.5 pl-3 pr-4 sm:pr-0">
                                            <TrashIcon className='w-6 h-6' />
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-200">

                                    {courses.map((course, index) => (
                                        <tr key={`certificateDetail-${index}`}>
                                            <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-0 text-center">{course.course_title}</td>
                                            <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 text-center">{course.organization_name}</td>
                                            <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 text-center">{course.year_of_course}</td>
                                            <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 text-center">{course.duration_of_course}</td>
                                            <td className="relative whitespace-nowrap py-4 pl-3 pr-4 text-sm font-medium sm:pr-0 text-center">
                                                <span onClick={() => onDeleteCoursesFromList(index)} className="text-indigo-600 hover:text-indigo-900">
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
            <form onSubmit={handleSubmit(onAddCourses)}>
                <div className='grid grid-cols-3 gap-5 max-md:grid-cols-2 max-sm:grid-cols-1'>
                    <div className="">
                        <label htmlFor="course_title" className="block text-sm font-medium leading-6 text-gray-900">
                            عنوان دوره
                        </label>
                        <div className="mt-2">
                            <div className="flex rounded-md shadow-sm ring-1 ring-inset ring-gray-300 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-600 sm:max-w-md">
                                <input
                                    {...register("course_title")}
                                    id="course_title"
                                    // onInput={persianCharacterAllowed}
                                    className="block flex-1 border-0 bg-transparent py-1.5 pr-1 text-gray-900 placeholder:text-gray-400 focus:ring-0 sm:text-sm sm:leading-6"
                                    placeholder="عنوان دوره"
                                />
                            </div>
                        </div>
                        {errors.course_title && (
                            <span className="text-red-500">
                                {errors.course_title.message}
                            </span>
                        )}
                    </div>
                    <div className="">
                        <label htmlFor="organization_name" className="block text-sm font-medium leading-6 text-gray-900">
                            نام موسسه
                        </label>
                        <div className="mt-2">
                            <div className="flex rounded-md shadow-sm ring-1 ring-inset ring-gray-300 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-600 sm:max-w-md">
                                <input
                                    {...register("organization_name")}
                                    id="organization_name"
                                    // onInput={persianCharacterAllowed}
                                    className="block flex-1 border-0 bg-transparent py-1.5 pr-1 text-gray-900 placeholder:text-gray-400 focus:ring-0 sm:text-sm sm:leading-6"
                                    placeholder="نام موسسه"
                                />
                            </div>
                        </div>
                        {errors.organization_name && (
                            <span className="text-red-500">
                                {errors.organization_name.message}
                            </span>
                        )}
                    </div>
                    <div className="">
                        <label htmlFor="year_of_course" className="block text-sm font-medium leading-6 text-gray-900">
                            سال گذراندن دوره
                        </label>
                        <div className="mt-2">
                            <div className="flex rounded-md shadow-sm ring-1 ring-inset ring-gray-300 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-600 sm:max-w-md">
                                <input
                                    {...register("year_of_course")}
                                    id="year_of_course"
                                    type='number'
                                    className="block flex-1 border-0 bg-transparent py-1.5 pr-1 text-gray-900 placeholder:text-gray-400 focus:ring-0 sm:text-sm sm:leading-6"
                                    placeholder="سال گذراندن دوره"
                                />
                            </div>
                        </div>
                        {errors.year_of_course && (
                            <span className="text-red-500">
                                {errors.year_of_course.message}
                            </span>
                        )}
                    </div>
                    <div className="">
                        <label htmlFor="duration_of_course" className="block text-sm font-medium leading-6 text-gray-900">
                            مدت دوره
                        </label>
                        <div className="mt-2">
                            <div className="flex rounded-md shadow-sm ring-1 ring-inset ring-gray-300 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-600 sm:max-w-md">
                                <input
                                    {...register("duration_of_course")}
                                    id="duration_of_course"
                                    // onInput={persianCharacterAllowed}
                                    className="block flex-1 border-0 bg-transparent py-1.5 pr-1 text-gray-900 placeholder:text-gray-400 focus:ring-0 sm:text-sm sm:leading-6"
                                    placeholder="مدت دوره"
                                />
                            </div>
                        </div>
                        {errors.duration_of_course && (
                            <span className="text-red-500">
                                {errors.duration_of_course.message}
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
                    <div className="self-end">
                        <button className='text-indigo-700 hover:text-indigo-900 font-semibold transition-colors duration-300 !cursor-pointer'>افزودن</button>
                    </div>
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
                    type='button'
                    onClick={onUpdateRegisterData}
                    className={`rounded-md bg-indigo-600 px-3 py-2 text-sm font-semibold text-white shadow-sm  
focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600`}
                >
                    بعدی
                </button>
            </div>
        </div>
    )
}
