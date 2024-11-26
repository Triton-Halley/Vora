import { zodResolver } from '@hookform/resolvers/zod'
import React, { useMemo } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { IRegisterData } from '../register';
import { isPersianCharactersOnly, persianCharacterAllowed } from '@/components/util/helper-functions';

export interface IRelationsInformationProps {
    onSubmit: (data: TFormRelationsInformation) => void;
    onStepBack: () => void;
    defaultValue: IRegisterData;
}

const form_schema = z.object({
    relation_one_first_name: z.string().min(1, "فیلد نام ضرروری است").superRefine((val, ctx) => {
        if (!isPersianCharactersOnly(val)) {
            ctx.addIssue({
                code: z.ZodIssueCode.custom,
                message: "لطفا اطلاعات خود را به زبان فارسی وارد کنید",
            })
        }
    }),
    relation_one_last_name: z.string().min(1, "فیلد نام خانوادگی ضرروری است").superRefine((val, ctx) => {
        if (!isPersianCharactersOnly(val)) {
            ctx.addIssue({
                code: z.ZodIssueCode.custom,
                message: "لطفا اطلاعات خود را به زبان فارسی وارد کنید",
            })
        }
    }),
    relation_one_type_of_relation: z.string().min(1, "فیلد نسبت ضرروری است").superRefine((val, ctx) => {
        if (!isPersianCharactersOnly(val)) {
            ctx.addIssue({
                code: z.ZodIssueCode.custom,
                message: "لطفا اطلاعات خود را به زبان فارسی وارد کنید",
            })
        }
    }),
    relation_one_job: z.string().min(1, "فیلد شغل ضرروری است").superRefine((val, ctx) => {
        if (!isPersianCharactersOnly(val)) {
            ctx.addIssue({
                code: z.ZodIssueCode.custom,
                message: "لطفا اطلاعات خود را به زبان فارسی وارد کنید",
            })
        }
    }),
    relation_one_workspace_name: z.string().min(1, "فیلد نام محل کار ضرروری است").superRefine((val, ctx) => {
        if (!isPersianCharactersOnly(val)) {
            ctx.addIssue({
                code: z.ZodIssueCode.custom,
                message: "لطفا اطلاعات خود را به زبان فارسی وارد کنید",
            })
        }
    }),
    relation_one_phone: z.coerce.string().min(11, "شماره تلفن وارد شده اشتباه است"),
    relation_two_first_name: z.string().min(1, "فیلد نام ضرروری است").superRefine((val, ctx) => {
        if (!isPersianCharactersOnly(val)) {
            ctx.addIssue({
                code: z.ZodIssueCode.custom,
                message: "لطفا اطلاعات خود را به زبان فارسی وارد کنید",
            })
        }
    }),
    relation_two_last_name: z.string().min(1, "فیلد نام خانوادگی ضرروری است").superRefine((val, ctx) => {
        if (!isPersianCharactersOnly(val)) {
            ctx.addIssue({
                code: z.ZodIssueCode.custom,
                message: "لطفا اطلاعات خود را به زبان فارسی وارد کنید",
            })
        }
    }),
    relation_two_type_of_relation: z.string().min(1, "فیلد نسبت ضرروری است").superRefine((val, ctx) => {
        if (!isPersianCharactersOnly(val)) {
            ctx.addIssue({
                code: z.ZodIssueCode.custom,
                message: "لطفا اطلاعات خود را به زبان فارسی وارد کنید",
            })
        }
    }),
    relation_two_job: z.string().min(1, "فیلد شغل ضرروری است").superRefine((val, ctx) => {
        if (!isPersianCharactersOnly(val)) {
            ctx.addIssue({
                code: z.ZodIssueCode.custom,
                message: "لطفا اطلاعات خود را به زبان فارسی وارد کنید",
            })
        }
    }),
    relation_two_workspace_name: z.string().min(1, "فیلد نام محل کار ضرروری است").superRefine((val, ctx) => {
        if (!isPersianCharactersOnly(val)) {
            ctx.addIssue({
                code: z.ZodIssueCode.custom,
                message: "لطفا اطلاعات خود را به زبان فارسی وارد کنید",
            })
        }
    }),
    relation_two_phone: z.coerce.string().min(11, "شماره تلفن وارد شده اشتباه است"),
})

export type TFormRelationsInformation = z.infer<typeof form_schema>
export default function RelationsInformation({ onSubmit, onStepBack, defaultValue }: IRelationsInformationProps) {

    const defaultValue_form: TFormRelationsInformation = useMemo(() => ({ ...defaultValue.relations }), [defaultValue])
    const { handleSubmit, register, reset, formState: { errors } } = useForm<TFormRelationsInformation>({
        resolver: zodResolver(form_schema)
    })

    return (
        <div>
            <form onSubmit={handleSubmit(onSubmit)}>
                <h1>مشخصات دو نفر از آشنایان از درج بستگان درجه یک (پدر، مادر، همسر، برادر و خواهر) خوداری نمایید.</h1>
                <div className='w-full my-10'>
                    <h3>آشنای اول</h3>
                    <div className='w-full grid grid-cols-3 gap-5 max-md:grid-cols-2 max-sm:grid-cols-1'>
                        <div className="">
                            <label htmlFor="relation_one_first_name" className="block text-sm font-medium leading-6 text-gray-900">
                                نام
                            </label>
                            <div className="mt-2">
                                <div className="flex rounded-md shadow-sm ring-1 ring-inset ring-gray-300 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-600 sm:max-w-md">
                                    <input
                                        {...register("relation_one_first_name")}
                                        id="relation_one_first_name"
                                        // onInput={persianCharacterAllowed}
                                        className="block flex-1 border-0 bg-transparent py-1.5 pr-1 text-gray-900 placeholder:text-gray-400 focus:ring-0 sm:text-sm sm:leading-6"
                                        placeholder="نام"
                                    />
                                </div>
                                {errors.relation_one_first_name && (
                                    <span className="text-red-500">
                                        {errors.relation_one_first_name.message}
                                    </span>
                                )}
                            </div>
                        </div>
                        <div className="">
                            <label htmlFor="relation_one_last_name" className="block text-sm font-medium leading-6 text-gray-900">
                                نام خانوادگی
                            </label>
                            <div className="mt-2">
                                <div className="flex rounded-md shadow-sm ring-1 ring-inset ring-gray-300 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-600 sm:max-w-md">
                                    <input
                                        {...register("relation_one_last_name")}
                                        id="relation_one_last_name"
                                        // onInput={persianCharacterAllowed}
                                        className="block flex-1 border-0 bg-transparent py-1.5 pr-1 text-gray-900 placeholder:text-gray-400 focus:ring-0 sm:text-sm sm:leading-6"
                                        placeholder="نام خانوادگی"
                                    />
                                </div>
                                {errors.relation_one_last_name && (
                                    <span className="text-red-500">
                                        {errors.relation_one_last_name.message}
                                    </span>
                                )}
                            </div>
                        </div>
                        <div className="">
                            <label htmlFor="relation_one_type_of_relation" className="block text-sm font-medium leading-6 text-gray-900">
                                نسبت
                            </label>
                            <div className="mt-2">
                                <div className="flex rounded-md shadow-sm ring-1 ring-inset ring-gray-300 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-600 sm:max-w-md">
                                    <input
                                        {...register("relation_one_type_of_relation")}
                                        id="relation_one_type_of_relation"
                                        // onInput={persianCharacterAllowed}
                                        className="block flex-1 border-0 bg-transparent py-1.5 pr-1 text-gray-900 placeholder:text-gray-400 focus:ring-0 sm:text-sm sm:leading-6"
                                        placeholder="نسبت"
                                    />
                                </div>
                                {errors.relation_one_type_of_relation && (
                                    <span className="text-red-500">
                                        {errors.relation_one_type_of_relation.message}
                                    </span>
                                )}
                            </div>
                        </div>
                        <div className="">
                            <label htmlFor="relation_one_job" className="block text-sm font-medium leading-6 text-gray-900">
                                شغل
                            </label>
                            <div className="mt-2">
                                <div className="flex rounded-md shadow-sm ring-1 ring-inset ring-gray-300 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-600 sm:max-w-md">
                                    <input
                                        {...register("relation_one_job")}
                                        id="relation_one_job"
                                        // onInput={persianCharacterAllowed}
                                        className="block flex-1 border-0 bg-transparent py-1.5 pr-1 text-gray-900 placeholder:text-gray-400 focus:ring-0 sm:text-sm sm:leading-6"
                                        placeholder="شغل"
                                    />
                                </div>
                                {errors.relation_one_job && (
                                    <span className="text-red-500">
                                        {errors.relation_one_job.message}
                                    </span>
                                )}
                            </div>
                        </div>
                        <div className="">
                            <label htmlFor="relation_one_workspace_name" className="block text-sm font-medium leading-6 text-gray-900">
                                نام محل کار
                            </label>
                            <div className="mt-2">
                                <div className="flex rounded-md shadow-sm ring-1 ring-inset ring-gray-300 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-600 sm:max-w-md">
                                    <input
                                        {...register("relation_one_workspace_name")}
                                        id="relation_one_workspace_name"
                                        // onInput={persianCharacterAllowed}
                                        className="block flex-1 border-0 bg-transparent py-1.5 pr-1 text-gray-900 placeholder:text-gray-400 focus:ring-0 sm:text-sm sm:leading-6"
                                        placeholder="نام محل کار"
                                    />
                                </div>
                                {errors.relation_one_workspace_name && (
                                    <span className="text-red-500">
                                        {errors.relation_one_workspace_name.message}
                                    </span>
                                )}
                            </div>
                        </div>
                        <div className="">
                            <label htmlFor="relation_one_phone" className="block text-sm font-medium leading-6 text-gray-900">
                                تلفن تماس
                            </label>
                            <div className="mt-2">
                                <div className="flex rounded-md shadow-sm ring-1 ring-inset ring-gray-300 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-600 sm:max-w-md">
                                    <input
                                        {...register("relation_one_phone")}
                                        id="relation_one_phone"
                                        type='number'
                                        className="block flex-1 border-0 bg-transparent py-1.5 pr-1 text-gray-900 placeholder:text-gray-400 focus:ring-0 sm:text-sm sm:leading-6"
                                        placeholder="تلفن تماس"
                                    />
                                </div>
                                {errors.relation_one_phone && (
                                    <span className="text-red-500">
                                        {errors.relation_one_phone.message}
                                    </span>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
                <div>
                    <h3>آشنای دوم</h3>
                    <div className='grid grid-cols-3 gap-5 max-md:grid-cols-2 max-sm:grid-cols-1'>
                        <div className="">
                            <label htmlFor="relation_two_first_name" className="block text-sm font-medium leading-6 text-gray-900">
                                نام
                            </label>
                            <div className="mt-2">
                                <div className="flex rounded-md shadow-sm ring-1 ring-inset ring-gray-300 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-600 sm:max-w-md">
                                    <input
                                        {...register("relation_two_first_name")}
                                        id="relation_two_first_name"
                                        // onInput={persianCharacterAllowed}
                                        className="block flex-1 border-0 bg-transparent py-1.5 pr-1 text-gray-900 placeholder:text-gray-400 focus:ring-0 sm:text-sm sm:leading-6"
                                        placeholder="نام"
                                    />
                                </div>
                                {errors.relation_two_first_name && (
                                    <span className="text-red-500">
                                        {errors.relation_two_first_name.message}
                                    </span>
                                )}
                            </div>
                        </div>
                        <div className="">
                            <label htmlFor="relation_two_last_name" className="block text-sm font-medium leading-6 text-gray-900">
                                نام خانوادگی
                            </label>
                            <div className="mt-2">
                                <div className="flex rounded-md shadow-sm ring-1 ring-inset ring-gray-300 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-600 sm:max-w-md">
                                    <input
                                        {...register("relation_two_last_name")}
                                        id="relation_two_last_name"
                                        // onInput={persianCharacterAllowed}
                                        className="block flex-1 border-0 bg-transparent py-1.5 pr-1 text-gray-900 placeholder:text-gray-400 focus:ring-0 sm:text-sm sm:leading-6"
                                        placeholder="نام خانوادگی"
                                    />
                                </div>
                                {errors.relation_two_last_name && (
                                    <span className="text-red-500">
                                        {errors.relation_two_last_name.message}
                                    </span>
                                )}
                            </div>
                        </div>
                        <div className="">
                            <label htmlFor="relation_two_type_of_relation" className="block text-sm font-medium leading-6 text-gray-900">
                                نسبت
                            </label>
                            <div className="mt-2">
                                <div className="flex rounded-md shadow-sm ring-1 ring-inset ring-gray-300 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-600 sm:max-w-md">
                                    <input
                                        {...register("relation_two_type_of_relation")}
                                        id="relation_two_type_of_relation"
                                        // onInput={persianCharacterAllowed}
                                        className="block flex-1 border-0 bg-transparent py-1.5 pr-1 text-gray-900 placeholder:text-gray-400 focus:ring-0 sm:text-sm sm:leading-6"
                                        placeholder="نسبت"
                                    />
                                </div>
                                {errors.relation_two_type_of_relation && (
                                    <span className="text-red-500">
                                        {errors.relation_two_type_of_relation.message}
                                    </span>
                                )}
                            </div>
                        </div>
                        <div className="">
                            <label htmlFor="relation_two_job" className="block text-sm font-medium leading-6 text-gray-900">
                                شغل
                            </label>
                            <div className="mt-2">
                                <div className="flex rounded-md shadow-sm ring-1 ring-inset ring-gray-300 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-600 sm:max-w-md">
                                    <input
                                        {...register("relation_two_job")}
                                        id="relation_two_job"
                                        // onInput={persianCharacterAllowed}
                                        className="block flex-1 border-0 bg-transparent py-1.5 pr-1 text-gray-900 placeholder:text-gray-400 focus:ring-0 sm:text-sm sm:leading-6"
                                        placeholder="شغل"
                                    />
                                </div>
                                {errors.relation_two_job && (
                                    <span className="text-red-500">
                                        {errors.relation_two_job.message}
                                    </span>
                                )}
                            </div>
                        </div>
                        <div className="">
                            <label htmlFor="relation_two_workspace_name" className="block text-sm font-medium leading-6 text-gray-900">
                                نام محل کار
                            </label>
                            <div className="mt-2">
                                <div className="flex rounded-md shadow-sm ring-1 ring-inset ring-gray-300 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-600 sm:max-w-md">
                                    <input
                                        {...register("relation_two_workspace_name")}
                                        id="relation_two_workspace_name"
                                        // onInput={persianCharacterAllowed}
                                        className="block flex-1 border-0 bg-transparent py-1.5 pr-1 text-gray-900 placeholder:text-gray-400 focus:ring-0 sm:text-sm sm:leading-6"
                                        placeholder="نام محل کار"
                                    />
                                </div>
                                {errors.relation_two_workspace_name && (
                                    <span className="text-red-500">
                                        {errors.relation_two_workspace_name.message}
                                    </span>
                                )}
                            </div>
                        </div>
                        <div className="">
                            <label htmlFor="relation_two_phone" className="block text-sm font-medium leading-6 text-gray-900">
                                تلفن تماس
                            </label>
                            <div className="mt-2">
                                <div className="flex rounded-md shadow-sm ring-1 ring-inset ring-gray-300 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-600 sm:max-w-md">
                                    <input
                                        {...register("relation_two_phone")}
                                        id="relation_two_phone"
                                        type='number'
                                        className="block flex-1 border-0 bg-transparent py-1.5 pr-1 text-gray-900 placeholder:text-gray-400 focus:ring-0 sm:text-sm sm:leading-6"
                                        placeholder="تلفن تماس"
                                    />
                                </div>
                                {errors.relation_two_phone && (
                                    <span className="text-red-500">
                                        {errors.relation_two_phone.message}
                                    </span>
                                )}
                            </div>
                        </div>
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
                        ثبت
                    </button>
                </div>
            </form>
        </div>
    )
}
