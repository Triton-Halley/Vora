import { TrashIcon } from '@heroicons/react/24/outline'
import { zodResolver } from '@hookform/resolvers/zod'
import React, { use, useCallback, useState } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { IRegisterData } from '../register'
import { isPersianCharactersOnly, persianCharacterAllowed } from '@/components/util/helper-functions'

export interface IRefererPersonProps {
    onSubmit: (data: TFormRefererPerson[]) => void;
    onStepBack: () => void;
    defaultValue: IRegisterData;
}

const form_schema = z.object({
    first_name: z.string().superRefine((val, ctx) => {
        if (!isPersianCharactersOnly(val)) {
            ctx.addIssue({
                code: z.ZodIssueCode.custom,
                message: "لطفا اطلاعات خود را به زبان فارسی وارد کنید",
            })
        }
    }),
    last_name: z.string().superRefine((val, ctx) => {
        if (!isPersianCharactersOnly(val)) {
            ctx.addIssue({
                code: z.ZodIssueCode.custom,
                message: "لطفا اطلاعات خود را به زبان فارسی وارد کنید",
            })
        }
    }),
    relation: z.string().superRefine((val, ctx) => {
        if (!isPersianCharactersOnly(val)) {
            ctx.addIssue({
                code: z.ZodIssueCode.custom,
                message: "لطفا اطلاعات خود را به زبان فارسی وارد کنید",
            })
        }
    }),
    duration_of_acquaintance: z.string().superRefine((val, ctx) => {
        if (!isPersianCharactersOnly(val)) {
            ctx.addIssue({
                code: z.ZodIssueCode.custom,
                message: "لطفا اطلاعات خود را به زبان فارسی وارد کنید",
            })
        }
    }),
    type_of_acquaintance: z.enum(["مستقیم", "با واسطه"]),
    job: z.string().superRefine((val, ctx) => {
        if (!isPersianCharactersOnly(val)) {
            ctx.addIssue({
                code: z.ZodIssueCode.custom,
                message: "لطفا اطلاعات خود را به زبان فارسی وارد کنید",
            })
        }
    }),
    workplace_name: z.string().superRefine((val, ctx) => {
        if (!isPersianCharactersOnly(val)) {
            ctx.addIssue({
                code: z.ZodIssueCode.custom,
                message: "لطفا اطلاعات خود را به زبان فارسی وارد کنید",
            })
        }
    }),
    tel: z.coerce.number()
})

export type TFormRefererPerson = z.infer<typeof form_schema>

export default function RefererPerson({ onSubmit, onStepBack, defaultValue }: IRefererPersonProps) {
    const [refererPersonList, setRefererPersonList] = useState<TFormRefererPerson[]>(defaultValue.referer_persons || [])
    const { handleSubmit, register, formState: { errors }, reset } = useForm<TFormRefererPerson>({
        resolver: zodResolver(form_schema)
    })

    const onUpdateRegisterData = useCallback(() => {
        onSubmit(refererPersonList)
        reset();
    }, [onSubmit, refererPersonList, reset])
    const onUpdateRefererPersonList = useCallback((data: TFormRefererPerson) => {
        setRefererPersonList((prev) => {
            const temp = [...prev]
            temp.push(data)
            return temp;
        })
        reset();
    }, [reset])

    const onDeleteRefererPerson = useCallback((index: number) => {
        setRefererPersonList((prev) => {
            const temp = [...prev]
            temp.splice(index)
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
                                            نام
                                        </th>
                                        <th scope="col" className="px-3 py-3.5 text-center text-sm font-semibold text-gray-900">
                                            نام خانوادگی
                                        </th>
                                        <th scope="col" className="px-3 py-3.5 text-center text-sm font-semibold text-gray-900">
                                            نسبت
                                        </th>
                                        <th scope="col" className="px-3 py-3.5 text-center text-sm font-semibold text-gray-900">
                                            مدت زمان آشنایی
                                        </th>
                                        <th scope="col" className="px-3 py-3.5 text-center text-sm font-semibold text-gray-900">
                                            نوع آشنایی
                                        </th>
                                        <th scope="col" className="px-3 py-3.5 text-center text-sm font-semibold text-gray-900">
                                            شغل
                                        </th>
                                        <th scope="col" className="relative py-3.5 pl-3 pr-4 sm:pr-0">
                                            <TrashIcon className='w-6 h-6' />
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-200">

                                    {refererPersonList.map((person, index) => (
                                        <tr key={`refererPersonList-${index}`}>
                                            <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-0 text-center">{person.first_name}</td>
                                            <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 text-center">{person.last_name}</td>
                                            <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 text-center">{person.relation}</td>
                                            <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 text-center">{person.duration_of_acquaintance}</td>
                                            <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 text-center">{person.type_of_acquaintance}</td>
                                            <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 text-center">{person.job}</td>
                                            <td className="relative whitespace-nowrap py-4 pl-3 pr-4 text-sm font-medium sm:pr-0 text-center">
                                                <span onClick={() => onDeleteRefererPerson(index)} className="text-indigo-600 hover:text-indigo-900">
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
            <form onSubmit={handleSubmit(onUpdateRefererPersonList)}>
                <div className='grid grid-cols-3 gap-3 max-md:grid-cols-2 max-sm:grid-cols-1'>
                    <div className="">
                        <label htmlFor="first_name" className="block text-sm font-medium leading-6 text-gray-900">
                            نام
                        </label>
                        <div className="mt-2">
                            <div className="flex rounded-md shadow-sm ring-1 ring-inset ring-gray-300 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-600 sm:max-w-md">
                                <input
                                    {...register("first_name")}
                                    id="first_name"
                                    // onInput={persianCharacterAllowed}
                                    className="block flex-1 border-0 bg-transparent py-1.5 pr-1 text-gray-900 placeholder:text-gray-400 focus:ring-0 sm:text-sm sm:leading-6"
                                    placeholder="نام"
                                />
                            </div>
                        </div>
                        {errors.first_name && (
                            <span className="text-red-500">
                                {errors.first_name.message}
                            </span>
                        )}
                    </div>
                    <div className="">
                        <label htmlFor="last_name" className="block text-sm font-medium leading-6 text-gray-900">
                            نام خانوادگی
                        </label>
                        <div className="mt-2">
                            <div className="flex rounded-md shadow-sm ring-1 ring-inset ring-gray-300 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-600 sm:max-w-md">
                                <input
                                    {...register("last_name")}
                                    id="last_name"
                                    // onInput={persianCharacterAllowed}
                                    className="block flex-1 border-0 bg-transparent py-1.5 pr-1 text-gray-900 placeholder:text-gray-400 focus:ring-0 sm:text-sm sm:leading-6"
                                    placeholder="نام خانوادگی"
                                />
                            </div>
                        </div>
                        {errors.last_name && (
                            <span className="text-red-500">
                                {errors.last_name.message}
                            </span>
                        )}
                    </div>
                    <div className="">
                        <label htmlFor="relation" className="block text-sm font-medium leading-6 text-gray-900">
                            نسبت
                        </label>
                        <div className="mt-2">
                            <div className="flex rounded-md shadow-sm ring-1 ring-inset ring-gray-300 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-600 sm:max-w-md">
                                <input
                                    {...register("relation")}
                                    id="relation"
                                    // onInput={persianCharacterAllowed}
                                    className="block flex-1 border-0 bg-transparent py-1.5 pr-1 text-gray-900 placeholder:text-gray-400 focus:ring-0 sm:text-sm sm:leading-6"
                                    placeholder="نسبت"
                                />
                            </div>
                        </div>
                        {errors.relation && (
                            <span className="text-red-500">
                                {errors.relation.message}
                            </span>
                        )}
                    </div>
                    <div className="">
                        <label htmlFor="duration_of_acquaintance" className="block text-sm font-medium leading-6 text-gray-900">
                            مدت زمان آشنایی
                        </label>
                        <div className="mt-2">
                            <div className="flex rounded-md shadow-sm ring-1 ring-inset ring-gray-300 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-600 sm:max-w-md">
                                <input
                                    {...register("duration_of_acquaintance")}
                                    // onInput={persianCharacterAllowed}
                                    id="duration_of_acquaintance"
                                    className="block flex-1 border-0 bg-transparent py-1.5 pr-1 text-gray-900 placeholder:text-gray-400 focus:ring-0 sm:text-sm sm:leading-6"
                                    placeholder="مدت زمان آشنایی"
                                />
                            </div>
                        </div>
                        {errors.duration_of_acquaintance && (
                            <span className="text-red-500">
                                {errors.duration_of_acquaintance.message}
                            </span>
                        )}
                    </div>
                    <div>
                        <label
                            htmlFor="type_of_acquaintance"
                            className="block text-sm font-medium leading-6 text-gray-900"
                        >
                            نوع آشنایی
                        </label>
                        <div className="mt-2">
                            <select
                                {...register("type_of_acquaintance")}
                                id="type_of_acquaintance"
                                className="block w-full rounded-md border-0 py-1.5 px-1.5 text-gray-900 shadow-sm ring-1
          ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:max-w-xs sm:text-sm sm:leading-6"
                            >
                                <option value={"مستقیم"}>مستقیم</option>
                                <option value={"با واسطه"}>با واسطه</option>

                            </select>
                            {errors.type_of_acquaintance && (
                                <span className="text-red-500">
                                    {errors.type_of_acquaintance.message}
                                </span>
                            )}
                        </div>
                    </div>
                    <div className="">
                        <label htmlFor="job" className="block text-sm font-medium leading-6 text-gray-900">
                            شغل
                        </label>
                        <div className="mt-2">
                            <div className="flex rounded-md shadow-sm ring-1 ring-inset ring-gray-300 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-600 sm:max-w-md">
                                <input
                                    {...register("job")}
                                    id="job"
                                    // onInput={persianCharacterAllowed}
                                    className="block flex-1 border-0 bg-transparent py-1.5 pr-1 text-gray-900 placeholder:text-gray-400 focus:ring-0 sm:text-sm sm:leading-6"
                                    placeholder="شغل"
                                />
                            </div>
                        </div>
                        {errors.job && (
                            <span className="text-red-500">
                                {errors.job.message}
                            </span>
                        )}
                    </div>
                    <div className="">
                        <label htmlFor="workplace_name" className="block text-sm font-medium leading-6 text-gray-900">
                            نام محل کار
                        </label>
                        <div className="mt-2">
                            <div className="flex rounded-md shadow-sm ring-1 ring-inset ring-gray-300 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-600 sm:max-w-md">
                                <input
                                    {...register("workplace_name")}
                                    id="workplace_name"
                                    // onInput={persianCharacterAllowed}
                                    className="block flex-1 border-0 bg-transparent py-1.5 pr-1 text-gray-900 placeholder:text-gray-400 focus:ring-0 sm:text-sm sm:leading-6"
                                    placeholder="نام محل کار"
                                />
                            </div>
                        </div>
                        {errors.workplace_name && (
                            <span className="text-red-500">
                                {errors.workplace_name.message}
                            </span>
                        )}
                    </div>
                    <div className="">
                        <label htmlFor="tel" className="block text-sm font-medium leading-6 text-gray-900">
                            تلفن تماس
                        </label>
                        <div className="mt-2">
                            <div className="flex rounded-md shadow-sm ring-1 ring-inset ring-gray-300 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-600 sm:max-w-md">
                                <input
                                    {...register("tel")}
                                    id="tel"
                                    type='number'
                                    className="block flex-1 border-0 bg-transparent py-1.5 pr-1 text-gray-900 placeholder:text-gray-400 focus:ring-0 sm:text-sm sm:leading-6"
                                    placeholder="تلفن تماس"
                                />
                            </div>
                        </div>
                        {errors.tel && (
                            <span className="text-red-500">
                                {errors.tel.message}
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
                    onClick={onStepBack}
                    className="rounded-md bg-indigo-500 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
                >
                    قبلی
                </button>
                <button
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
