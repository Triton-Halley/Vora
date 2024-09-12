import React, { useMemo } from 'react'
import { useForm, UseFormReturn, Controller } from 'react-hook-form'
import { form_type, IRegisterData } from '../register'
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { UserCircleIcon } from '@heroicons/react/24/solid';
import { DatePicker } from "zaman";
import { isValidIranianNationalCode } from '@/components/util/helper-functions';

export const form_schema = z.object({
    firstName: z.string().min(1, "فیلد نام ضروری است"),
    lastName: z.string().min(1, "فیلد نام خانوادگی ضروری است"),
    fatherName: z.string().min(1, "فیلد نام پدر ضروری است"),
    nationalId: z.string().min(10, "کدملی وارد شده صحیح نیست").refine((data) => isValidIranianNationalCode(data), {
        message: "کدملی وارد شده صحیح نیست"
    }),
    birthdayDate: z.number({
        required_error: "فیلد تاریخ تولد ضروری هست"
    }).min(1),
    birthLocation: z.string().min(1, "فیلد محل تولد ضروری هست"),
    gender: z.enum(["men", "women"]),
    religion: z.enum(["Islam", "Zoroastrian", "Klimi", "Assyrian", "christian", "Jew", "others"]),
    nationality: z.enum(["iranian", "foreign"]),
    avatar: z
        .instanceof(FileList)
        .refine((file) => file?.length == 1, 'عکس پرسنلی ضروری است')
})

export type TFormIdentityProfile = z.infer<typeof form_schema>;
export interface IIdentityProfile extends IRegisterData {
    firstName: string;
    lastName: string;
    fatherName: string;
    nationalId: string;
    birthdayDate: number;
    birthLocation: string;
    gender: "men" | "women";
    religion: "Islam" | "Zoroastrian" | "Klimi" | "Assyrian" | "christian" | "Jew" | "others";
    nationality: "iranian" | "foreign";
    avatar: FileList;
}
export interface IIdentityProfileProps {
    onSubmit: (data: IIdentityProfile) => void;
    onStepBack: () => void;
    defaultValue: IRegisterData;
}

export default function IdentityProfile({ onSubmit, onStepBack, defaultValue }: IIdentityProfileProps) {

    const defaultValue_form: TFormIdentityProfile = useMemo(() => ({
        avatar: defaultValue.avatar,
        birthdayDate: defaultValue.birthdayDate,
        birthLocation: defaultValue.birthLocation,
        fatherName: defaultValue.fatherName,
        firstName: defaultValue.firstName,
        gender: defaultValue.gender,
        lastName: defaultValue.lastName,
        nationalId: defaultValue.nationalId,
        nationality: defaultValue.nationality,
        religion: defaultValue.religion
    }), [defaultValue])

    const { handleSubmit, register, formState: { errors }, control } = useForm<TFormIdentityProfile>({
        resolver: zodResolver(form_schema),
        defaultValues: defaultValue_form
    })

    return (
        <form onSubmit={handleSubmit((data) => onSubmit(data as IIdentityProfile))} >

            <div className='grid grid-cols-3 gap-5'>
                <div className="">
                    <label htmlFor="firstName" className="block text-sm font-medium leading-6 text-gray-900">
                        نام
                    </label>
                    <div className="mt-2">
                        <div className="flex rounded-md shadow-sm ring-1 ring-inset ring-gray-300 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-600 sm:max-w-md">
                            <input
                                {...register("firstName")}
                                id="firstName"
                                autoComplete="name"
                                className="block flex-1 outline-none border-0 bg-transparent py-1.5 p-1 text-gray-900 placeholder:text-gray-400 focus:ring-0 sm:text-sm sm:leading-6"
                                placeholder="نام"
                            />
                        </div>
                        {errors.firstName && (
                            <span className="text-red-500">
                                {errors.firstName.message}
                            </span>
                        )}
                    </div>
                </div>
                <div className="">
                    <label htmlFor="lastName" className="block text-sm font-medium leading-6 text-gray-900">
                        نام خانوادگی
                    </label>
                    <div className="mt-2">
                        <div className="flex rounded-md shadow-sm ring-1 ring-inset ring-gray-300 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-600 sm:max-w-md">
                            <input
                                {...register("lastName")}
                                id="lastName"
                                autoComplete="family-name"
                                className="block flex-1 border-0 bg-transparent py-1.5 p-1 outline-none text-gray-900 placeholder:text-gray-400 focus:ring-0 sm:text-sm sm:leading-6"
                                placeholder="نام خانوادگی"
                            />
                        </div>
                        {errors.lastName && (
                            <span className="text-red-500">
                                {errors.lastName.message}
                            </span>
                        )}
                    </div>
                </div>
                <div className="">
                    <label htmlFor="fatherName" className="block text-sm font-medium leading-6 text-gray-900">
                        نام پدر
                    </label>
                    <div className="mt-2">
                        <div className="flex rounded-md shadow-sm ring-1 ring-inset ring-gray-300 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-600 sm:max-w-md">
                            <input
                                {...register("fatherName")}
                                id="fatherName"
                                className="block outline-none flex-1 border-0 bg-transparent py-1.5 p-1 text-gray-900 placeholder:text-gray-400 focus:ring-0 sm:text-sm sm:leading-6"
                                placeholder="نام پدر"
                            />
                        </div>
                        {errors.fatherName && (
                            <span className="text-red-500">
                                {errors.fatherName.message}
                            </span>
                        )}
                    </div>
                </div>
                <div className="">
                    <label htmlFor="nationalId" className="block text-sm font-medium leading-6 text-gray-900">
                        کدملی
                    </label>
                    <div className="mt-2">
                        <div className="flex rounded-md shadow-sm ring-1 ring-inset ring-gray-300 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-600 sm:max-w-md">
                            <input
                                {...register("nationalId")}
                                id="nationalId"
                                type='number'
                                className="block outline-none flex-1 border-0 bg-transparent py-1.5 p-1 text-gray-900 placeholder:text-gray-400 focus:ring-0 sm:text-sm sm:leading-6"
                                placeholder="کدملی"
                            />
                        </div>
                        {errors.nationalId && (
                            <span className="text-red-500">
                                {errors.nationalId.message}
                            </span>
                        )}
                    </div>
                </div>
                <div className="">
                    <label htmlFor="birthdayDate" className="block text-sm font-medium leading-6 text-gray-900">
                        تاریخ تولد
                    </label>
                    <div className="mt-2">
                        <div className="flex rounded-md shadow-sm ring-1 ring-inset ring-gray-300 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-600 sm:max-w-md datepicker-form-component">
                            <Controller
                                name='birthdayDate'
                                control={control}
                                render={({ field }) => <DatePicker className='!z-50' defaultValue={field.value} onChange={(date) => field.onChange(date.value.getTime())} />}

                            />
                        </div>
                        {errors.birthdayDate && (
                            <span className="text-red-500">
                                {errors.birthdayDate.message}
                            </span>
                        )}
                    </div>
                </div>
                <div className="">
                    <label htmlFor="birthLocation" className="block text-sm font-medium leading-6 text-gray-900">
                        محل تولد
                    </label>
                    <div className="mt-2">
                        <div className="flex rounded-md shadow-sm ring-1 ring-inset ring-gray-300 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-600 sm:max-w-md">
                            <input
                                {...register("birthLocation")}
                                id="birthLocation"
                                className="block outline-none flex-1 border-0 bg-transparent py-1.5 p-1 text-gray-900 placeholder:text-gray-400 focus:ring-0 sm:text-sm sm:leading-6"
                                placeholder="محل تولد"
                            />
                        </div>
                        {errors.birthLocation && (
                            <span className="text-red-500">
                                {errors.birthLocation.message}
                            </span>
                        )}
                    </div>
                </div>
                <div>
                    <label
                        htmlFor="gender"
                        className="block text-sm font-medium leading-6 text-gray-900"
                    >
                        جنسیت
                    </label>
                    <div className="mt-2">
                        <select
                            {...register("gender")}
                            id="gender"
                            className="block outline-none w-full rounded-md border-0 py-1.5 px-1.5 text-gray-900 shadow-sm ring-1
          ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:max-w-xs sm:text-sm sm:leading-6"
                        >
                            <option value={"men"}>مرد</option>
                            <option value={"women"}>زن</option>
                        </select>
                    </div>
                    {errors.gender && (
                        <span className="text-red-500">
                            {errors.gender.message}
                        </span>
                    )}
                </div>
                <div>
                    <label
                        htmlFor="religion"
                        className="block text-sm font-medium leading-6 text-gray-900"
                    >
                        دین
                    </label>
                    <div className="mt-2">
                        <select
                            {...register("religion")}
                            id="religion"
                            className="block outline-none w-full rounded-md border-0 py-1.5 px-1.5 text-gray-900 shadow-sm ring-1
          ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:max-w-xs sm:text-sm sm:leading-6"
                        >
                            <option value={"Islam"}>اسلام</option>
                            <option value={"Zoroastrian"}>زرتشتی</option>
                            <option value={"Klimi"}>کلیمی</option>
                            <option value={"Assyrian"}>آشوری</option>
                            <option value={"christian"}>مسیحی</option>
                            <option value={"Jew"}>یهودی</option>
                            <option value={"others"}>سایر ادیان</option>
                        </select>
                    </div>
                    {errors.religion && (
                        <span className="text-red-500">
                            {errors.religion.message}
                        </span>
                    )}
                </div>
                <div>
                    <label
                        htmlFor="nationality"
                        className="block outline-none text-sm font-medium leading-6 text-gray-900"
                    >
                        ملیت
                    </label>
                    <div className="mt-2">
                        <select
                            {...register("nationality")}
                            id="nationality"
                            className="block w-full rounded-md border-0 py-1.5 px-1.5 text-gray-900 shadow-sm ring-1
          ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:max-w-xs sm:text-sm sm:leading-6"
                        >
                            <option value={"iranian"}>ایرانی</option>
                            <option value={"foreign"}>اتباع خارجی</option>
                        </select>
                    </div>
                    {errors.nationality && (
                        <span className="text-red-500">
                            {errors.nationality.message}
                        </span>
                    )}
                </div>
            </div>
            <div className='border-t w-full border-gray-300 mt-5'></div>
            <div className="col-span-full">
                <label htmlFor="photo" className="block text-sm font-medium leading-6 text-gray-900">
                    عکس پرسنلی
                </label>
                <div className="mt-2 flex items-center gap-x-3">
                    <UserCircleIcon className="h-12 w-12 text-gray-300" aria-hidden="true" />
                    <input
                        {...register("avatar")}
                        id='photo'
                        type="file"
                        accept='image/*'
                        className="rounded-md bg-white text-sm font-semibold outline-none text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50"
                    />
                </div>
                {errors.avatar && (
                    <span className="text-red-500">
                        {errors.avatar.message}
                    </span>
                )}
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
    )
}
