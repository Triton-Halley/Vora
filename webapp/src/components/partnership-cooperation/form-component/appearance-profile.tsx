import { zodResolver } from '@hookform/resolvers/zod'
import React, { useMemo } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { IRegisterData } from '../register';
import { isPersianCharactersOnly, persianCharacterAllowed } from '@/components/util/helper-functions';

export interface IAppearanceProfileProps {
    onSubmit: (data: TFormAppearanceProfile) => void;
    onStepBack: () => void;
    defaultValue: IRegisterData;
}

const form_schema = z.object({
    blood_type: z.enum(["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"]),
    height: z.coerce.number(),
    weight: z.coerce.number(),
    physical_status: z.string().optional().superRefine((val, ctx) => {
        if (val && !isPersianCharactersOnly(val)) {
            ctx.addIssue({
                code: z.ZodIssueCode.custom,
                message: "لطفا اطلاعات خود را به زبان فارسی وارد کنید",
            })
        }
    }),
    special_disease: z.string().optional().superRefine((val, ctx) => {
        if (val && !isPersianCharactersOnly(val)) {
            ctx.addIssue({
                code: z.ZodIssueCode.custom,
                message: "لطفا اطلاعات خود را به زبان فارسی وارد کنید",
            })
        }
    }),
    surgical_history: z.string().optional().superRefine((val, ctx) => {
        if (val && !isPersianCharactersOnly(val)) {
            ctx.addIssue({
                code: z.ZodIssueCode.custom,
                message: "لطفا اطلاعات خود را به زبان فارسی وارد کنید",
            })
        }
    }),
    medications: z.string().optional().superRefine((val, ctx) => {
        if (val && !isPersianCharactersOnly(val)) {
            ctx.addIssue({
                code: z.ZodIssueCode.custom,
                message: "لطفا اطلاعات خود را به زبان فارسی وارد کنید",
            })
        }
    })
})

export type TFormAppearanceProfile = z.infer<typeof form_schema>
export default function AppearanceProfile({ onSubmit, onStepBack, defaultValue }: IAppearanceProfileProps) {
    const defaultValue_form: TFormAppearanceProfile = useMemo(() => ({ ...defaultValue.appearance_profile }), [defaultValue])

    const { handleSubmit, register, formState: { errors }, watch } = useForm<TFormAppearanceProfile>({
        resolver: zodResolver(form_schema),
        defaultValues: defaultValue_form
    })

    return (
        <div>
            <form onSubmit={handleSubmit(onSubmit)}>
                <div className='grid grid-cols-3 gap-5 max-md:grid-cols-2 max-sm:grid-cols-1'>
                    <div>
                        <label
                            htmlFor="blood_type"
                            className="block text-sm font-medium leading-6 text-gray-900"
                        >
                            گروه خونی
                        </label>
                        <div className="mt-2">
                            <select
                                {...register("blood_type")}
                                id="blood_type"
                                className="block w-full rounded-md border-0 py-1.5 px-1.5 text-gray-900 shadow-sm ring-1
                                ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:max-w-xs sm:text-sm sm:leading-6"
                            >
                                <option value={"A+"}>A+</option>
                                <option value={"A-"}>A-</option>
                                <option value={"B+"}>B+</option>
                                <option value={"B-"}>B-</option>
                                <option value={"AB+"}>AB+</option>
                                <option value={"AB-"}>AB-</option>
                                <option value={"O+"}>O+</option>
                                <option value={"O-"}>O-</option>
                            </select>
                            {errors.blood_type && (
                                <span className="text-red-500">
                                    {errors.blood_type.message}
                                </span>
                            )}
                        </div>
                    </div>
                    <div>
                        <label htmlFor="height" className="block text-sm font-medium leading-6 text-gray-900">
                            قد (سانتی متر)
                        </label>
                        <div className="mt-2">
                            <div className="flex rounded-md shadow-sm ring-1 ring-inset ring-gray-300 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-600 sm:max-w-md">
                                <input
                                    {...register("height")}
                                    id="height"
                                    type='number'
                                    className="block flex-1 border-0 bg-transparent py-1.5 pr-1 text-gray-900 placeholder:text-gray-400 focus:ring-0 sm:text-sm sm:leading-6"
                                />
                            </div>
                        </div>
                        {errors.height && (
                            <span className="text-red-500">
                                {errors.height.message}
                            </span>
                        )}
                    </div>
                    <div>
                        <label htmlFor="weight" className="block text-sm font-medium leading-6 text-gray-900">
                            وزن (کیلو گرم)
                        </label>
                        <div className="mt-2">
                            <div className="flex rounded-md shadow-sm ring-1 ring-inset ring-gray-300 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-600 sm:max-w-md">
                                <input
                                    {...register("weight")}
                                    id="weight"
                                    type='number'
                                    className="block flex-1 border-0 bg-transparent py-1.5 pr-1 text-gray-900 placeholder:text-gray-400 focus:ring-0 sm:text-sm sm:leading-6"
                                />
                            </div>
                        </div>
                        {errors.weight && (
                            <span className="text-red-500">
                                {errors.weight.message}
                            </span>
                        )}
                    </div>
                    <div>
                        <label htmlFor="physical_status" className="block text-sm font-medium leading-6 text-gray-900">
                            وضعیت جسمانی (دارای معلولیت یا بیماری های خاص (محدودیت حرکتی، ضعف شدید بینایی، لکنت زبان، قطع عضو، ام اس، ناشنوایی مادرزادی، پیوند کبد، پیوند کلیه، هموفیلی، تالاسمی،بیماری زمینه ای مادرزادی و ...))
                        </label>
                        <div className="mt-2">
                            <div className="flex rounded-md shadow-sm ring-1 ring-inset ring-gray-300 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-600 sm:max-w-md">
                                <input
                                    {...register("physical_status")}
                                    id="physical_status"
                                    className="block flex-1 border-0 bg-transparent py-1.5 pr-1 text-gray-900 placeholder:text-gray-400 focus:ring-0 sm:text-sm sm:leading-6"
                                />
                            </div>
                        </div>
                        {errors.physical_status && (
                            <span className="text-red-500">
                                {errors.physical_status.message}
                            </span>
                        )}
                    </div>
                    <div>
                        <label htmlFor="special_disease" className="block text-sm font-medium leading-6 text-gray-900">
                            مبتلا به بیماری های مزمن (صرع، دیابت، نارسائی کلیوی، دیسک کمر، سرطان، نارسائی کبدی، هپاتیت، فشار خون، بیماری های قلبی، آرتروز و نظایر آنها)
                        </label>
                        <div className="mt-2">
                            <div className="flex rounded-md shadow-sm ring-1 ring-inset ring-gray-300 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-600 sm:max-w-md">
                                <input
                                    {...register("special_disease")}
                                    id="special_disease"
                                    // onInput={persianCharacterAllowed}
                                    className="block flex-1 border-0 bg-transparent py-1.5 pr-1 text-gray-900 placeholder:text-gray-400 focus:ring-0 sm:text-sm sm:leading-6"
                                />
                            </div>
                        </div>
                        {errors.special_disease && (
                            <span className="text-red-500">
                                {errors.special_disease.message}
                            </span>
                        )}
                    </div>
                    <div>
                        <label htmlFor="surgical_history" className="block text-sm font-medium leading-6 text-gray-900">
                            دارو های مصرفی
                        </label>
                        <div className="mt-2">
                            <div className="flex rounded-md shadow-sm ring-1 ring-inset ring-gray-300 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-600 sm:max-w-md">
                                <input
                                    {...register("surgical_history")}
                                    id="surgical_history"
                                    // onInput={persianCharacterAllowed}
                                    className="block flex-1 border-0 bg-transparent py-1.5 pr-1 text-gray-900 placeholder:text-gray-400 focus:ring-0 sm:text-sm sm:leading-6"
                                />
                            </div>
                        </div>
                        {errors.surgical_history && (
                            <span className="text-red-500">
                                {errors.surgical_history.message}
                            </span>
                        )}
                    </div>
                    <div>
                        <label htmlFor="medications" className="block text-sm font-medium leading-6 text-gray-900">
                            سابقه عمل جراحی
                        </label>
                        <div className="mt-2">
                            <div className="flex rounded-md shadow-sm ring-1 ring-inset ring-gray-300 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-600 sm:max-w-md">
                                <input
                                    {...register("medications")}
                                    id="medications"
                                    // onInput={persianCharacterAllowed}
                                    className="block flex-1 border-0 bg-transparent py-1.5 pr-1 text-gray-900 placeholder:text-gray-400 focus:ring-0 sm:text-sm sm:leading-6"
                                />
                            </div>
                        </div>
                        {errors.medications && (
                            <span className="text-red-500">
                                {errors.medications.message}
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
                        type='submit'
                        className={`rounded-md bg-indigo-600 px-3 py-2 text-sm font-semibold text-white shadow-sm  
    focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600`}
                    >
                        بعدی
                    </button>
                </div>
            </form>
        </div>
    )
}
