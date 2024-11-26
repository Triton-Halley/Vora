import { zodResolver } from '@hookform/resolvers/zod'
import React, { useMemo } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { IRegisterData } from '../register';
import { isPersianCharactersOnly, persianCharacterAllowed } from '@/components/util/helper-functions';

export interface IPersonalInformationProps {
    onSubmit: (data: TFormPersonalInformation) => void;
    onStepBack: () => void;
    defaultValue: IRegisterData;
}
// maritalStatus
const form_schema = z.object({
    marital: z.object({
        status: z.enum(["مجرد", "متاهل", "متارکه", "فوت همسر"]),
        partner_name: z.string().optional().superRefine((val, ctx) => {
            if (val && !isPersianCharactersOnly(val)) {
                ctx.addIssue({
                    code: z.ZodIssueCode.custom,
                    message: "لطفا اطلاعات خود را به زبان فارسی وارد کنید",
                })
            }
        }),
        partner_education: z.enum(["زیر دیپلم", "دیپلم", "دانشجو", "کاردانی", "کارشناسی", "کارشناسی ارشد", "دکتر"]).optional(),
        partner_job: z.string().optional().superRefine((val, ctx) => {
            if (val && !isPersianCharactersOnly(val)) {
                ctx.addIssue({
                    code: z.ZodIssueCode.custom,
                    message: "لطفا اطلاعات خود را به زبان فارسی وارد کنید",
                })
            }
        }),
        partner_workspace: z.string().optional().superRefine((val, ctx) => {
            if (val && !isPersianCharactersOnly(val)) {
                ctx.addIssue({
                    code: z.ZodIssueCode.custom,
                    message: "لطفا اطلاعات خود را به زبان فارسی وارد کنید",
                })
            }
        }),
        num_of_children: z.coerce.number().optional()

    }).superRefine((val, ctx) => {
        if (val.status === "متاهل" && (val.partner_name === undefined || val.partner_name.length === 0)) {
            ctx.addIssue({
                code: "custom",
                message: "فیلد نام و نام خانوادگی همسر ضرروری است",
                path: ["partner_name"],
                params: {
                    test: "salam"
                }
            })
        }
        if (val.status === "متاهل" && (val.num_of_children === undefined)) {
            ctx.addIssue({
                code: "custom",
                message: "فیلد تعداد فرزند ضرروری است",
                path: ["num_of_children"]
            })
        }
        if (val.status === "متاهل" && (val.partner_education === undefined || val.partner_education.length === 0)) {
            ctx.addIssue({
                code: "custom",
                message: "فیلد تحصیلات همسر ضرروری است",
                path: ["partner_education"]
            })
        }
        if (val.status === "متاهل" && (val.partner_job === undefined || val.partner_job.length === 0)) {
            ctx.addIssue({
                code: "custom",
                message: "فیلد شعل همسر ضرروری است",
                path: ["partner_job"]
            })
        } else {
            return z.OK
        }
    }),
    militaryServiceStatus: z.enum(["کارت پایان خدمت", "در حال خدمت", "معافیت تحصیلی", "معافیت دائم", "انجام نشده"]),
    fatherEducation: z.enum(["زیر دیپلم", "دیپلم", "دانشجو", "کاردانی", "کارشناسی", "کارشناسی ارشد", "دکتر"]),
    fatherJob: z.string().min(1, "فیلد شغل پدر ضرروری است").superRefine((val, ctx) => {
        if (!isPersianCharactersOnly(val)) {
            ctx.addIssue({
                code: z.ZodIssueCode.custom,
                message: "لطفا اطلاعات خود را به زبان فارسی وارد کنید",
            })
        }
    }),
    motherEducation: z.enum(["زیر دیپلم", "دیپلم", "دانشجو", "کاردانی", "کارشناسی", "کارشناسی ارشد", "دکتر"]),
    motherJob: z.string().min(1, "فیلد شغل مادر ضرروری است").superRefine((val, ctx) => {
        if (!isPersianCharactersOnly(val)) {
            ctx.addIssue({
                code: z.ZodIssueCode.custom,
                message: "لطفا اطلاعات خود را به زبان فارسی وارد کنید",
            })
        }
    }),
    residenceStatus: z.enum(["منزل شخصی", "منزل والدین", "منزل استیجاری", "سایر"]),
    cityOfResidence: z.enum(["تهران", "البرز", "سایر شهرستان های استان تهران", "خارج از تهران"]),
    addressOfResidence: z.string().min(1, "فیلد آدرس محل سکونت ضرروری است").superRefine((val, ctx) => {
        if (!isPersianCharactersOnly(val)) {
            ctx.addIssue({
                code: z.ZodIssueCode.custom,
                message: "لطفا اطلاعات خود را به زبان فارسی وارد کنید",
            })
        }
    }),
    homeTel: z.coerce.number(),
    durationAtCurrentResidence: z.string().min(1, "فیلد مدت زمان سکونت ضرروری است").superRefine((val, ctx) => {
        if (!isPersianCharactersOnly(val)) {
            ctx.addIssue({
                code: z.ZodIssueCode.custom,
                message: "لطفا اطلاعات خود را به زبان فارسی وارد کنید",
            })
        }
    }),
})
export type TFormPersonalInformation = z.infer<typeof form_schema>
export default function PersonalInformation({ onSubmit, onStepBack, defaultValue }: IPersonalInformationProps) {
    const defaultValue_form: TFormPersonalInformation = useMemo(() => ({ ...defaultValue.personal_information }), [defaultValue])
    const { handleSubmit, formState: { errors, ...formstate }, register, watch, ...p } = useForm<TFormPersonalInformation>({
        resolver: zodResolver(form_schema),
        defaultValues: defaultValue_form
    })
    const maritalStatus = watch("marital.status")
    return (
        <div>
            <form onSubmit={handleSubmit(onSubmit)}>
                <div className='grid grid-cols-3 gap-5 max-md:grid-cols-2 max-sm:grid-cols-1'>
                    <div>
                        <label
                            htmlFor="marital.status"
                            className="block text-sm font-medium leading-6 text-gray-900"
                        >
                            وضعیت تاهل
                        </label>
                        <div className="mt-2">
                            <select
                                {...register("marital.status")}
                                id="marital.status"
                                className="block w-full rounded-md border-0 py-1.5 px-1.5 text-gray-900 shadow-sm ring-1
          ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:max-w-xs sm:text-sm sm:leading-6"
                            >
                                <option value={"مجرد"}>مجرد</option>
                                <option value={"متاهل"}>متاهل</option>
                                <option value={"متارکه"}>متارکه</option>
                                <option value={"فوت همسر"}>فوت همسر</option>
                            </select>
                            {errors.marital?.status && (
                                <span className="text-red-500">
                                    {errors.marital.status.message}
                                </span>
                            )}
                        </div>
                    </div>
                    {maritalStatus === "متاهل" && (<>
                        <div className="">
                            <label htmlFor="marital.partner_name" className="block text-sm font-medium leading-6 text-gray-900">
                                نام و نام خانوادگی همسر
                            </label>
                            <div className="mt-2">
                                <div className="flex rounded-md shadow-sm ring-1 ring-inset ring-gray-300 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-600 sm:max-w-md">
                                    <input
                                        {...register("marital.partner_name", { pattern: /^[\u0600-\u06FF\s]+$/ })}
                                        // onInput={persianCharacterAllowed}
                                        id="marital.partner_name"
                                        className="block flex-1 border-0 bg-transparent py-1.5 pr-1 text-gray-900 placeholder:text-gray-400 focus:ring-0 sm:text-sm sm:leading-6"
                                        placeholder="نام و نام خانوادگی همسر"
                                    />
                                </div>
                            </div>
                            {errors.marital?.partner_name && (
                                <span className="text-red-500">
                                    {errors.marital.partner_name.message}
                                </span>
                            )}
                        </div>
                        <div className="">
                            <label htmlFor="marital.partner_education" className="block text-sm font-medium leading-6 text-gray-900">
                                تحصیلات همسر
                            </label>
                            <div className="mt-2">
                                <select
                                    {...register("marital.partner_education")}
                                    id="marital.partner_education"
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
                                {errors.marital?.partner_education && (
                                    <span className="text-red-500">
                                        {errors.marital.partner_education.message}
                                    </span>
                                )}
                            </div>
                        </div>
                        <div className="">
                            <label htmlFor="marital.partner_job" className="block text-sm font-medium leading-6 text-gray-900">
                                شغل همسر
                            </label>
                            <div className="mt-2">
                                <div className="flex rounded-md shadow-sm ring-1 ring-inset ring-gray-300 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-600 sm:max-w-md">
                                    <input
                                        {...register("marital.partner_job")}
                                        id="marital.partner_job"
                                        // onInput={persianCharacterAllowed}
                                        className="block flex-1 border-0 bg-transparent py-1.5 pr-1 text-gray-900 placeholder:text-gray-400 focus:ring-0 sm:text-sm sm:leading-6"
                                        placeholder="شغل همسر"
                                    />
                                </div>
                            </div>
                            {errors.marital?.partner_job && (
                                <span className="text-red-500">
                                    {errors.marital.partner_job.message}
                                </span>
                            )}
                        </div>
                        <div className="">
                            <label htmlFor="marital.partner_workspace" className="block text-sm font-medium leading-6 text-gray-900">
                                محل کار همسر
                            </label>
                            <div className="mt-2">
                                <div className="flex rounded-md shadow-sm ring-1 ring-inset ring-gray-300 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-600 sm:max-w-md">
                                    <input
                                        {...register("marital.partner_workspace")}
                                        id="marital.partner_workspace"
                                        // onInput={persianCharacterAllowed}
                                        className="block flex-1 border-0 bg-transparent py-1.5 pr-1 text-gray-900 placeholder:text-gray-400 focus:ring-0 sm:text-sm sm:leading-6"
                                        placeholder="محل کار همسر"
                                    />
                                </div>
                            </div>
                            {errors.marital?.partner_workspace && (
                                <span className="text-red-500">
                                    {errors.marital.partner_workspace.message}
                                </span>
                            )}
                        </div>
                        <div className="">
                            <label htmlFor="marital.num_of_children" className="block text-sm font-medium leading-6 text-gray-900">
                                تعداد فرزند
                            </label>
                            <div className="mt-2">
                                <div className="flex rounded-md shadow-sm ring-1 ring-inset ring-gray-300 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-600 sm:max-w-md">
                                    <input
                                        {...register("marital.num_of_children")}
                                        id="marital.num_of_children"
                                        defaultValue={0}
                                        type='number'
                                        className="block flex-1 border-0 bg-transparent py-1.5 pr-1 text-gray-900 placeholder:text-gray-400 focus:ring-0 sm:text-sm sm:leading-6"
                                        placeholder="تعداد فرزند"
                                    />
                                </div>
                            </div>
                            {errors.marital?.num_of_children && (
                                <span className="text-red-500">
                                    {errors.marital.num_of_children.message}
                                </span>
                            )}
                        </div>


                    </>)}
                    <div>
                        <label
                            htmlFor="militaryServiceStatus"
                            className="block text-sm font-medium leading-6 text-gray-900"
                        >
                            وضعیت نطام وظیفه
                        </label>
                        <div className="mt-2">
                            <select
                                {...register("militaryServiceStatus")}
                                id="militaryServiceStatus"
                                className="block w-full rounded-md border-0 py-1.5 px-1.5 text-gray-900 shadow-sm ring-1
                                ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:max-w-xs sm:text-sm sm:leading-6"
                            >
                                <option value={"کارت پایان خدمت"}>کارت پایان خدمت</option>
                                <option value={"در حال خدمت"}>در حال خدمت</option>
                                <option value={"معافیت تحصیلی"}>معافیت تحصیلی</option>
                                <option value={"معافیت دائم"}>معافیت دائم</option>
                                <option value={"انجام نشده"}>انجام نشده</option>
                            </select>
                            {errors.militaryServiceStatus && (
                                <span className="text-red-500">
                                    {errors.militaryServiceStatus.message}
                                </span>
                            )}
                        </div>
                    </div>
                    <div>
                        <label
                            htmlFor="fatherEducation"
                            className="block text-sm font-medium leading-6 text-gray-900"
                        >
                            تحصیلات پدر
                        </label>
                        <div className="mt-2">
                            <select
                                {...register("fatherEducation")}
                                id="fatherEducation"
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
                            {errors.fatherEducation && (
                                <span className="text-red-500">
                                    {errors.fatherEducation.message}
                                </span>
                            )}
                        </div>
                    </div>
                    <div className="">
                        <label htmlFor="fatherJob" className="block text-sm font-medium leading-6 text-gray-900">
                            شغل پدر
                        </label>
                        <div className="mt-2">
                            <div className="flex rounded-md shadow-sm ring-1 ring-inset ring-gray-300 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-600 sm:max-w-md">
                                <input
                                    {...register("fatherJob")}
                                    id="fatherJob"
                                    // onInput={persianCharacterAllowed}
                                    className="block flex-1 border-0 bg-transparent py-1.5 pr-1 text-gray-900 placeholder:text-gray-400 focus:ring-0 sm:text-sm sm:leading-6"
                                    placeholder="شغل پدر"
                                />
                            </div>
                        </div>
                        {errors.fatherJob && (
                            <span className="text-red-500">
                                {errors.fatherJob.message}
                            </span>
                        )}
                    </div>
                    <div>
                        <label
                            htmlFor="motherEducation"
                            className="block text-sm font-medium leading-6 text-gray-900"
                        >
                            تحصیلات مادر
                        </label>
                        <div className="mt-2">
                            <select
                                {...register("motherEducation")}
                                id="motherEducation"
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
                            {errors.motherEducation && (
                                <span className="text-red-500">
                                    {errors.motherEducation.message}
                                </span>
                            )}
                        </div>
                    </div>
                    <div className="">
                        <label htmlFor="motherJob" className="block text-sm font-medium leading-6 text-gray-900">
                            شغل مادر
                        </label>
                        <div className="mt-2">
                            <div className="flex rounded-md shadow-sm ring-1 ring-inset ring-gray-300 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-600 sm:max-w-md">
                                <input
                                    {...register("motherJob")}
                                    id="motherJob"
                                    // onInput={persianCharacterAllowed}
                                    className="block flex-1 border-0 bg-transparent py-1.5 pr-1 text-gray-900 placeholder:text-gray-400 focus:ring-0 sm:text-sm sm:leading-6"
                                    placeholder="شغل مادر"
                                />
                            </div>
                        </div>
                        {errors.motherJob && (
                            <span className="text-red-500">
                                {errors.motherJob.message}
                            </span>
                        )}
                    </div>
                    <div>
                        <label
                            htmlFor="residenceStatus"
                            className="block text-sm font-medium leading-6 text-gray-900"
                        >
                            وضعیت سکونت
                        </label>
                        <div className="mt-2">
                            <select
                                {...register("residenceStatus")}
                                id="residenceStatus"
                                className="block w-full rounded-md border-0 py-1.5 px-1.5 text-gray-900 shadow-sm ring-1
                                ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:max-w-xs sm:text-sm sm:leading-6"
                            >
                                <option value={"منزل شخصی"}>منزل شخصی</option>
                                <option value={"منزل والدین"}>منزل والدین</option>
                                <option value={"منزل استیجاری"}>منزل استیجاری</option>
                                <option value={"سایر"}>سایر</option>
                            </select>
                            {errors.residenceStatus && (
                                <span className="text-red-500">
                                    {errors.residenceStatus.message}
                                </span>
                            )}
                        </div>
                    </div>
                    <div>
                        <label
                            htmlFor="cityOfResidence"
                            className="block text-sm font-medium leading-6 text-gray-900"
                        >
                            شهر سکونت
                        </label>
                        <div className="mt-2">
                            <select
                                {...register("cityOfResidence")}
                                id="cityOfResidence"
                                className="block w-full rounded-md border-0 py-1.5 px-1.5 text-gray-900 shadow-sm ring-1
                                ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:max-w-xs sm:text-sm sm:leading-6"
                            >
                                <option value={"تهران"}>تهران</option>
                                <option value={"البرز"}>البرز</option>
                                <option value={"سایر شهرستان های استان تهران"}>سایر شهرستان های استان تهران</option>
                                <option value={"خارج از تهران"}>خارج از تهران</option>
                            </select>
                            {errors.cityOfResidence && (
                                <span className="text-red-500">
                                    {errors.cityOfResidence.message}
                                </span>
                            )}
                        </div>
                    </div>
                    <div>
                        <label htmlFor="addressOfResidence" className="block text-sm font-medium leading-6 text-gray-900">
                            آدرس محل سکونت
                        </label>
                        <div className="mt-2">
                            <div className="flex rounded-md shadow-sm ring-1 ring-inset ring-gray-300 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-600 sm:max-w-md">
                                <input
                                    {...register("addressOfResidence")}
                                    id="addressOfResidence"
                                    // onInput={persianCharacterAllowed}
                                    className="block flex-1 border-0 bg-transparent py-1.5 pr-1 text-gray-900 placeholder:text-gray-400 focus:ring-0 sm:text-sm sm:leading-6"
                                    placeholder="آدرس محل سکونت"
                                />
                            </div>
                        </div>
                        {errors.addressOfResidence && (
                            <span className="text-red-500">
                                {errors.addressOfResidence.message}
                            </span>
                        )}
                    </div>
                    <div>
                        <label htmlFor="homeTel" className="block text-sm font-medium leading-6 text-gray-900">
                            تلفن منزل
                        </label>
                        <div className="mt-2">
                            <div className="flex rounded-md shadow-sm ring-1 ring-inset ring-gray-300 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-600 sm:max-w-md">
                                <input
                                    {...register("homeTel")}
                                    type='number'
                                    id="homeTel"
                                    maxLength={11}
                                    className="block flex-1 border-0 bg-transparent py-1.5 pr-1 text-gray-900 placeholder:text-gray-400 focus:ring-0 sm:text-sm sm:leading-6"
                                    placeholder="تلفن منزل"
                                />
                            </div>
                        </div>
                        {errors.homeTel && (
                            <span className="text-red-500">
                                {errors.homeTel.message}
                            </span>
                        )}
                    </div>
                    <div>
                        <label htmlFor="durationAtCurrentResidence" className="block text-sm font-medium leading-6 text-gray-900">
                            مدت زمان سکونت
                        </label>
                        <div className="mt-2">
                            <div className="flex rounded-md shadow-sm ring-1 ring-inset ring-gray-300 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-600 sm:max-w-md">
                                <input
                                    {...register("durationAtCurrentResidence")}
                                    id="durationAtCurrentResidence"
                                    // onInput={persianCharacterAllowed}
                                    className="block flex-1 border-0 bg-transparent py-1.5 pr-1 text-gray-900 placeholder:text-gray-400 focus:ring-0 sm:text-sm sm:leading-6"
                                    placeholder="مدت زمان سکونت"
                                />
                            </div>
                        </div>
                        {errors.durationAtCurrentResidence && (
                            <span className="text-red-500">
                                {errors.durationAtCurrentResidence.message}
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
