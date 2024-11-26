import { zodResolver } from '@hookform/resolvers/zod';
import React, { useMemo } from 'react'
import { Controller, useForm } from 'react-hook-form';
import { DatePicker } from 'zaman';
import { z } from 'zod'
import { IRegisterData } from '../register';
import { isPersianCharactersOnly, persianCharacterAllowed } from '@/components/util/helper-functions';

export interface IJobInformationProps {
    onSubmit: (data: TJobInformationForm) => void;
    onStepBack: () => void;
    defaultValue: IRegisterData;
}

const form_schema = z.object({
    start_availability_date: z.string().optional(),
    current_hospital_staff: z.boolean().optional(),
    previous_hospital_experience: z.boolean().optional(),
    currently_employed: z.boolean().optional(),
    willing_to_work_at_two_places: z.boolean().optional(),
    retired_or_bought_out: z.boolean().optional(),
    military_person: z.boolean().optional(),
    type_insurance: z.string().optional().superRefine((val, ctx) => {
        if (val && !isPersianCharactersOnly(val)) {
            ctx.addIssue({
                code: z.ZodIssueCode.custom,
                message: "لطفا اطلاعات خود را به زبان فارسی وارد کنید",
            })
        }
    }),
    total_year_of_insurance: z.coerce.string().optional(),
    has_insurance_history: z.boolean().optional(),
})

export type TJobInformationForm = z.infer<typeof form_schema>;
export default function JobInformation({ onSubmit, onStepBack, defaultValue }: IJobInformationProps) {

    const defaultValue_form: TJobInformationForm = useMemo(() => ({ ...defaultValue.job_information }), [defaultValue])

    const { handleSubmit, register, formState: { errors }, control, watch } = useForm<TJobInformationForm>({
        resolver: zodResolver(form_schema),
        defaultValues: defaultValue_form
    })
    const has_insurance_history = watch("has_insurance_history")
    return (
        <div>
            <form onSubmit={handleSubmit(onSubmit)}>
                <div className=''>
                    <div className="">
                        <label htmlFor="start_availability_date" className="block text-sm font-medium leading-6 text-gray-900">
                            تاریخ آمادگی برای شروع همکاری
                        </label>
                        <div className="mt-2">
                            <div className="flex rounded-md shadow-sm ring-1 ring-inset ring-gray-300 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-600 sm:max-w-md datepicker-form-component">
                                <Controller
                                    name='start_availability_date'
                                    control={control}
                                    render={({ field }) => <DatePicker className='!z-50' {...field} onChange={(date) => field.onChange(date.value.toString())} />}

                                />
                            </div>
                            {errors.start_availability_date && (
                                <span className="text-red-500">
                                    {errors.start_availability_date.message}
                                </span>
                            )}
                        </div>
                    </div>
                    <div>
                        <div className='flex items-center gap-2 my-5'>
                            <input
                                id='current_hospital_staff'
                                {...register("current_hospital_staff")}
                                type="checkbox"
                                className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-600"

                            />
                            <label htmlFor="current_hospital_staff" className="block text-sm font-medium leading-6 text-gray-900">
                                از پرسنل حال حاظر بیمارستان های المهدی می باشم
                            </label>

                        </div>
                        {errors.current_hospital_staff && (
                            <span className="text-red-500">
                                {errors.current_hospital_staff.message}
                            </span>
                        )}
                    </div>
                    <div>
                        <div className='flex items-center gap-2 my-5'>
                            <input
                                id='previous_hospital_experience'
                                {...register("previous_hospital_experience")}
                                type="checkbox"
                                className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-600"

                            />
                            <label htmlFor="previous_hospital_experience" className="block text-sm font-medium leading-6 text-gray-900">
                                سابقه همکاری با بیمارستان های المهدی را در گذشته دارم
                            </label>

                        </div>
                        {errors.previous_hospital_experience && (
                            <span className="text-red-500">
                                {errors.previous_hospital_experience.message}
                            </span>
                        )}
                    </div>
                    <div>
                        <div className='flex items-center gap-2 my-5'>
                            <input
                                id='currently_employed'
                                {...register("currently_employed")}
                                type="checkbox"
                                className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-600"

                            />
                            <label htmlFor="currently_employed" className="block text-sm font-medium leading-6 text-gray-900">
                                در حال حاظر مشغول به کار می باشم
                            </label>

                        </div>
                        {errors.currently_employed && (
                            <span className="text-red-500">
                                {errors.currently_employed.message}
                            </span>
                        )}
                    </div>
                    <div>
                        <div className='flex items-center gap-2 my-5'>
                            <input
                                id='willing_to_work_at_two_places'
                                {...register("willing_to_work_at_two_places")}
                                type="checkbox"
                                className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-600"

                            />
                            <label htmlFor="willing_to_work_at_two_places" className="block text-sm font-medium leading-6 text-gray-900">
                                تمایل به دو جا کار بودن
                            </label>

                        </div>
                        {errors.willing_to_work_at_two_places && (
                            <span className="text-red-500">
                                {errors.willing_to_work_at_two_places.message}
                            </span>
                        )}
                    </div>
                    <div>
                        <div className='flex items-center gap-2 my-5'>
                            <input
                                id='retired_or_bought_out'
                                {...register("retired_or_bought_out")}
                                type="checkbox"
                                className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-600"

                            />
                            <label htmlFor="retired_or_bought_out" className="block text-sm font-medium leading-6 text-gray-900">
                                بازنشسته، بازخرید
                            </label>

                        </div>
                        {errors.retired_or_bought_out && (
                            <span className="text-red-500">
                                {errors.retired_or_bought_out.message}
                            </span>
                        )}
                    </div>
                    <div>
                        <div className='flex items-center gap-2 my-5'>
                            <input
                                id='military_person'
                                {...register("military_person")}
                                type="checkbox"
                                className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-600"

                            />
                            <label htmlFor="military_person" className="block text-sm font-medium leading-6 text-gray-900">
                                نظامی
                            </label>

                        </div>
                        {errors.military_person && (
                            <span className="text-red-500">
                                {errors.military_person.message}
                            </span>
                        )}
                    </div>
                    <div>
                        <div className='flex items-center gap-2 my-5'>
                            <input
                                id='noWorkExperience'
                                {...register("has_insurance_history")}
                                type="checkbox"
                                className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-600"

                            />
                            <label htmlFor="has_insurance_history" className="block text-sm font-medium leading-6 text-gray-900">
                                سابقه بیمه
                            </label>
                        </div>
                        {errors.has_insurance_history && (
                            <span className="text-red-500">
                                {errors.has_insurance_history.message}
                            </span>
                        )}
                    </div>
                    {has_insurance_history && (<>
                        <div className="">
                            <label htmlFor="fatherName" className="block text-sm font-medium leading-6 text-gray-900">
                                نوع بیمه
                            </label>
                            <div className="mt-2">
                                <div className="flex rounded-md shadow-sm ring-1 ring-inset ring-gray-300 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-600 sm:max-w-md">
                                    <input
                                        {...register("type_insurance")}
                                        id="fatherName"
                                        // onInput={persianCharacterAllowed}
                                        className="block outline-none flex-1 border-0 bg-transparent py-1.5 p-1 text-gray-900 placeholder:text-gray-400 focus:ring-0 sm:text-sm sm:leading-6"
                                        placeholder="نوع بیمه"
                                    />
                                </div>
                                {errors.type_insurance && (
                                    <span className="text-red-500">
                                        {errors.type_insurance.message}
                                    </span>
                                )}
                            </div>
                        </div>
                        <div className="">
                            <label htmlFor="total_year_of_insurance" className="block text-sm font-medium leading-6 text-gray-900">
                                جمع سال های سابقه بیمه
                            </label>
                            <div className="mt-2">
                                <div className="flex rounded-md shadow-sm ring-1 ring-inset ring-gray-300 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-600 sm:max-w-md">
                                    <input
                                        {...register("total_year_of_insurance")}
                                        id="total_year_of_insurance"
                                        // onInput={persianCharacterAllowed}
                                        className="block outline-none flex-1 border-0 bg-transparent py-1.5 p-1 text-gray-900 placeholder:text-gray-400 focus:ring-0 sm:text-sm sm:leading-6"
                                        placeholder="جمع سال های سابقه بیمه"
                                    />
                                </div>
                                {errors.total_year_of_insurance && (
                                    <span className="text-red-500">
                                        {errors.total_year_of_insurance.message}
                                    </span>
                                )}
                            </div>
                        </div>

                    </>)}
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
                        بعدی
                    </button>
                </div>
            </form>
        </div>
    )
}
