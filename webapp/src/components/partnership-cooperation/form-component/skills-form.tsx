import { zodResolver } from '@hookform/resolvers/zod'
import React, { useMemo } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { IRegisterData } from '../register';
import { isPersianCharactersOnly, persianCharacterAllowed } from '@/components/util/helper-functions';

export interface ISkillFormProps {
    onSubmit: (data: TFormSkillsForm) => void;
    onStepBack: () => void;
    defaultValue: IRegisterData;
}
const skill_rate = ["عدم آشنایی", "ضعیف", "متوسط", "خوب", "خیلی خوب", "عالی"]
const form_schema = z.object({
    computer_skill: z.enum(["عدم آشنایی", "ضعیف", "متوسط", "خوب", "خیلی خوب", "عالی"], {
        message: "یک مورد را انتخاب کنید"
    }),
    word_skill: z.enum(["عدم آشنایی", "ضعیف", "متوسط", "خوب", "خیلی خوب", "عالی"], {
        message: "یک مورد را انتخاب کنید"
    }),
    excel_skill: z.enum(["عدم آشنایی", "ضعیف", "متوسط", "خوب", "خیلی خوب", "عالی"], {
        message: "یک مورد را انتخاب کنید"
    }),
    powerpoint_skill: z.enum(["عدم آشنایی", "ضعیف", "متوسط", "خوب", "خیلی خوب", "عالی"], {
        message: "یک مورد را انتخاب کنید"
    }),
    rahkaran_sofware_skill: z.enum(["عدم آشنایی", "ضعیف", "متوسط", "خوب", "خیلی خوب", "عالی"], {
        message: "یک مورد را انتخاب کنید"
    }),
    kasra_software_skill: z.enum(["عدم آشنایی", "ضعیف", "متوسط", "خوب", "خیلی خوب", "عالی"], {
        message: "یک مورد را انتخاب کنید"
    }),
    didgah_software_skill: z.enum(["عدم آشنایی", "ضعیف", "متوسط", "خوب", "خیلی خوب", "عالی"], {
        message: "یک مورد را انتخاب کنید"
    }),
    his_software_skill: z.enum(["عدم آشنایی", "ضعیف", "متوسط", "خوب", "خیلی خوب", "عالی"], {
        message: "یک مورد را انتخاب کنید"
    }),
    other_computer_skills: z.string().optional().superRefine((val, ctx) => {
        if (val && !isPersianCharactersOnly(val)) {
            ctx.addIssue({
                code: z.ZodIssueCode.custom,
                message: "لطفا اطلاعات خود را به زبان فارسی وارد کنید",
            })
        }
    }),
    english_skill: z.enum(["عدم آشنایی", "ضعیف", "متوسط", "خوب", "خیلی خوب", "عالی"], {
        message: "یک مورد را انتخاب کنید"
    }),
    english_skill_description: z.string().optional().superRefine((val, ctx) => {
        if (val && !isPersianCharactersOnly(val)) {
            ctx.addIssue({
                code: z.ZodIssueCode.custom,
                message: "لطفا اطلاعات خود را به زبان فارسی وارد کنید",
            })
        }
    }),
    english_certificate: z.enum(["", "IELTS", "TOFEL", "TOLIMO", "MCHE"]).optional(),
    arabic_skill: z.enum(["عدم آشنایی", "ضعیف", "متوسط", "خوب", "خیلی خوب", "عالی"], {
        message: "یک مورد را انتخاب کنید"
    }),
    arabic_skill_description: z.string().optional().superRefine((val, ctx) => {
        if (val && !isPersianCharactersOnly(val)) {
            ctx.addIssue({
                code: z.ZodIssueCode.custom,
                message: "لطفا اطلاعات خود را به زبان فارسی وارد کنید",
            })
        }
    }),
    other_language_description: z.string().optional().superRefine((val, ctx) => {
        if (val && !isPersianCharactersOnly(val)) {
            ctx.addIssue({
                code: z.ZodIssueCode.custom,
                message: "لطفا اطلاعات خود را به زبان فارسی وارد کنید",
            })
        }
    }),
    dialects_accents_description: z.string().optional().superRefine((val, ctx) => {
        if (val && !isPersianCharactersOnly(val)) {
            ctx.addIssue({
                code: z.ZodIssueCode.custom,
                message: "لطفا اطلاعات خود را به زبان فارسی وارد کنید",
            })
        }
    }),
    other_skills: z.string().optional().superRefine((val, ctx) => {
        if (val && !isPersianCharactersOnly(val)) {
            ctx.addIssue({
                code: z.ZodIssueCode.custom,
                message: "لطفا اطلاعات خود را به زبان فارسی وارد کنید",
            })
        }
    }),
})

export type TFormSkillsForm = z.infer<typeof form_schema>

export default function SkillsForm({ onSubmit, onStepBack, defaultValue }: ISkillFormProps) {
    const defaultValue_form: TFormSkillsForm = useMemo(() => ({ ...defaultValue.skills }), [defaultValue])
    const { handleSubmit, register, reset, formState: { errors } } = useForm<TFormSkillsForm>({
        resolver: zodResolver(form_schema),
        defaultValues: defaultValue_form
    })

    return (
        <div>
            <form onSubmit={handleSubmit(onSubmit)}>
                <div className='grid grid-cols-3 gap-5 max-md:grid-cols-2 max-sm:grid-cols-1'>
                    <div>
                        <label
                            htmlFor="computer_skill"
                            className="block text-sm font-medium leading-6 text-gray-900"
                        >
                            کاربری کامپیوتر
                        </label>
                        <div className="mt-2">
                            <select
                                {...register("computer_skill")}
                                id="computer_skill"
                                className="outline-none block w-full rounded-md border-0 py-1.5 px-1.5 text-gray-900 shadow-sm ring-1
          ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:max-w-xs sm:text-sm sm:leading-6"
                            >
                                <option value={""}>انتخاب ...</option>
                                {skill_rate.map((rate, i) => <option key={`rate-computer-skill-${rate}-${i}`} value={rate}>{rate}</option>)}
                            </select>
                            {errors.computer_skill && (
                                <span className="text-red-500">
                                    {errors.computer_skill.message}
                                </span>
                            )}
                        </div>
                    </div>
                    <div>
                        <label
                            htmlFor="word_skill"
                            className="block text-sm font-medium leading-6 text-gray-900"
                        >
                            Word
                        </label>
                        <div className="mt-2">
                            <select
                                {...register("word_skill")}
                                id="word_skill"
                                className="outline-none block w-full rounded-md border-0 py-1.5 px-1.5 text-gray-900 shadow-sm ring-1
          ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:max-w-xs sm:text-sm sm:leading-6"
                            >
                                <option value={""}>انتخاب ...</option>
                                {skill_rate.map((rate, i) => <option key={`rate-word_skill-${rate}-${i}`} value={rate}>{rate}</option>)}
                            </select>
                            {errors.word_skill && (
                                <span className="text-red-500">
                                    {errors.word_skill.message}
                                </span>
                            )}
                        </div>
                    </div>
                    <div>
                        <label
                            htmlFor="excel_skill"
                            className="block text-sm font-medium leading-6 text-gray-900"
                        >
                            Excel
                        </label>
                        <div className="mt-2">
                            <select
                                {...register("excel_skill")}
                                id="excel_skill"
                                className="outline-none block w-full rounded-md border-0 py-1.5 px-1.5 text-gray-900 shadow-sm ring-1
          ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:max-w-xs sm:text-sm sm:leading-6"
                            >
                                <option value={""}>انتخاب ...</option>
                                {skill_rate.map((rate, i) => <option key={`rate-excel_skill-${rate}-${i}`} value={rate}>{rate}</option>)}
                            </select>
                            {errors.excel_skill && (
                                <span className="text-red-500">
                                    {errors.excel_skill.message}
                                </span>
                            )}
                        </div>
                    </div>
                    <div>
                        <label
                            htmlFor="powerpoint_skill"
                            className="block text-sm font-medium leading-6 text-gray-900"
                        >
                            PowerPoint
                        </label>
                        <div className="mt-2">
                            <select
                                {...register("powerpoint_skill")}
                                id="powerpoint_skill"
                                className="outline-none block w-full rounded-md border-0 py-1.5 px-1.5 text-gray-900 shadow-sm ring-1
          ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:max-w-xs sm:text-sm sm:leading-6"
                            >
                                <option value={""}>انتخاب ...</option>
                                {skill_rate.map((rate, i) => <option key={`rate-powerpoint_skill-${rate}-${i}`} value={rate}>{rate}</option>)}
                            </select>
                            {errors.powerpoint_skill && (
                                <span className="text-red-500">
                                    {errors.powerpoint_skill.message}
                                </span>
                            )}
                        </div>
                    </div>
                    <div>
                        <label
                            htmlFor="rahkaran_sofware_skill"
                            className="block text-sm font-medium leading-6 text-gray-900"
                        >
                            نرم افزار راهکاران
                        </label>
                        <div className="mt-2">
                            <select
                                {...register("rahkaran_sofware_skill")}
                                id="rahkaran_sofware_skill"
                                className="outline-none block w-full rounded-md border-0 py-1.5 px-1.5 text-gray-900 shadow-sm ring-1
          ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:max-w-xs sm:text-sm sm:leading-6"
                            >
                                <option value={""}>انتخاب ...</option>
                                {skill_rate.map((rate, i) => <option key={`rate-rahkaran_sofware_skill-${rate}-${i}`} value={rate}>{rate}</option>)}
                            </select>
                            {errors.rahkaran_sofware_skill && (
                                <span className="text-red-500">
                                    {errors.rahkaran_sofware_skill.message}
                                </span>
                            )}
                        </div>
                    </div>
                    <div>
                        <label
                            htmlFor="kasra_software_skill"
                            className="block text-sm font-medium leading-6 text-gray-900"
                        >
                            نرم افزار کسرا
                        </label>
                        <div className="mt-2">
                            <select
                                {...register("kasra_software_skill")}
                                id="kasra_software_skill"
                                className="outline-none block w-full rounded-md border-0 py-1.5 px-1.5 text-gray-900 shadow-sm ring-1
          ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:max-w-xs sm:text-sm sm:leading-6"
                            >
                                <option value={""}>انتخاب ...</option>
                                {skill_rate.map((rate, i) => <option key={`rate-kasra_software_skill-${rate}-${i}`} value={rate}>{rate}</option>)}
                            </select>
                            {errors.kasra_software_skill && (
                                <span className="text-red-500">
                                    {errors.kasra_software_skill.message}
                                </span>
                            )}
                        </div>
                    </div>
                    <div>
                        <label
                            htmlFor="didgah_software_skill"
                            className="block text-sm font-medium leading-6 text-gray-900"
                        >
                            نرم افزار دیدگاه(اتوماسیون اداری)
                        </label>
                        <div className="mt-2">
                            <select
                                {...register("didgah_software_skill")}
                                id="didgah_software_skill"
                                className="outline-none block w-full rounded-md border-0 py-1.5 px-1.5 text-gray-900 shadow-sm ring-1
          ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:max-w-xs sm:text-sm sm:leading-6"
                            >
                                <option value={""}>انتخاب ...</option>
                                {skill_rate.map((rate, i) => <option key={`rate-didgah_software_skill-${rate}-${i}`} value={rate}>{rate}</option>)}
                            </select>
                            {errors.didgah_software_skill && (
                                <span className="text-red-500">
                                    {errors.didgah_software_skill.message}
                                </span>
                            )}
                        </div>
                    </div>
                    <div>
                        <label
                            htmlFor="his_software_skill"
                            className="block text-sm font-medium leading-6 text-gray-900"
                        >
                            نرم افزار HIS
                        </label>
                        <div className="mt-2">
                            <select
                                {...register("his_software_skill")}
                                id="his_software_skill"
                                className="block w-full outline-none rounded-md border-0 py-1.5 px-1.5 text-gray-900 shadow-sm ring-1
          ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:max-w-xs sm:text-sm sm:leading-6"
                            >
                                <option value={""}>انتخاب ...</option>
                                {skill_rate.map((rate, i) => <option key={`rate-his_software_skill-${rate}-${i}`} value={rate}>{rate}</option>)}
                            </select>
                            {errors.his_software_skill && (
                                <span className="text-red-500">
                                    {errors.his_software_skill.message}
                                </span>
                            )}
                        </div>
                    </div>
                    <div className="">
                        <label htmlFor="other_computer_skills" className="block text-sm font-medium leading-6 text-gray-900">
                            سایر با ذکر توضیحات در مورد میزان تسلط
                        </label>
                        <div className="mt-2">
                            <div className="flex rounded-md shadow-sm ring-1 ring-inset ring-gray-300 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-600 sm:max-w-md">
                                <textarea
                                    {...register("other_computer_skills")}
                                    id="other_computer_skills"
                                    // onInput={persianCharacterAllowed}
                                    className="block flex-1 border-0 outline-none bg-transparent py-1.5 pr-1 text-gray-900 placeholder:text-gray-400 focus:ring-0 sm:text-sm sm:leading-6"
                                    placeholder="سایر با ذکر توضیحات در مورد میزان تسلط"
                                />
                            </div>
                        </div>
                        {errors.other_computer_skills && (
                            <span className="text-red-500">
                                {errors.other_computer_skills.message}
                            </span>
                        )}
                    </div>
                    <div>
                        <label
                            htmlFor="english_skill"
                            className="block text-sm font-medium leading-6 text-gray-900"
                        >
                            زبان انگلیسی
                        </label>
                        <div className="mt-2">
                            <select
                                {...register("english_skill")}
                                id="english_skill"
                                className="block w-full outline-none rounded-md border-0 py-1.5 px-1.5 text-gray-900 shadow-sm ring-1
          ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:max-w-xs sm:text-sm sm:leading-6"
                            >
                                <option value={""}>انتخاب ...</option>
                                {skill_rate.map((rate, i) => <option key={`rate-his_english_skill-${rate}-${i}`} value={rate}>{rate}</option>)}
                            </select>
                            {errors.english_skill && (
                                <span className="text-red-500">
                                    {errors.english_skill.message}
                                </span>
                            )}
                        </div>
                    </div>
                    <div className="">
                        <label htmlFor="english_skill_description" className="block text-sm font-medium leading-6 text-gray-900">
                            توضیحات
                        </label>
                        <div className="mt-2">
                            <div className="flex rounded-md shadow-sm ring-1 ring-inset ring-gray-300 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-600 sm:max-w-md">
                                <textarea
                                    {...register("english_skill_description")}
                                    id="english_skill_description"
                                    // onInput={persianCharacterAllowed}
                                    className="block flex-1 border-0 outline-none bg-transparent py-1.5 pr-1 text-gray-900 placeholder:text-gray-400 focus:ring-0 sm:text-sm sm:leading-6"
                                    placeholder="توضیحات"
                                />
                            </div>
                        </div>
                        {errors.english_skill_description && (
                            <span className="text-red-500">
                                {errors.english_skill_description.message}
                            </span>
                        )}
                    </div>
                    <div>
                        <label
                            htmlFor="english_certificate"
                            className="block text-sm font-medium leading-6 text-gray-900"
                        >

                            نوع مدرک
                        </label>
                        <div className="mt-2">
                            <select
                                {...register("english_certificate")}
                                id="english_certificate"
                                className="block w-full outline-none rounded-md border-0 py-1.5 px-1.5 text-gray-900 shadow-sm ring-1
          ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:max-w-xs sm:text-sm sm:leading-6"
                            >
                                <option value={""}>انتخاب ...</option>
                                <option value={"IELTS"}>IELTS</option>
                                <option value={"TOFEL"}>TOFEL</option>
                                <option value={"TOLIMO"}>TOLIMO</option>
                                <option value={"MCHE"}>MCHE</option>
                            </select>
                            {errors.english_certificate && (
                                <span className="text-red-500">
                                    {errors.english_certificate.message}
                                </span>
                            )}
                        </div>
                    </div>
                    <div>
                        <label
                            htmlFor="arabic_skill"
                            className="block text-sm font-medium leading-6 text-gray-900"
                        >
                            زبان عربی
                        </label>
                        <div className="mt-2">
                            <select
                                {...register("arabic_skill")}
                                id="arabic_skill"
                                className="block w-full outline-none rounded-md border-0 py-1.5 px-1.5 text-gray-900 shadow-sm ring-1
          ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:max-w-xs sm:text-sm sm:leading-6"
                            >
                                <option value={""}>انتخاب ...</option>
                                {skill_rate.map((rate, i) => <option key={`rate-arabic_skill-${rate}-${i}`} value={rate}>{rate}</option>)}
                            </select>
                            {errors.arabic_skill && (
                                <span className="text-red-500">
                                    {errors.arabic_skill.message}
                                </span>
                            )}
                        </div>
                    </div>
                    <div className="">
                        <label htmlFor="arabic_skill_description" className="block text-sm font-medium leading-6 text-gray-900">
                            توضیحات
                        </label>
                        <div className="mt-2">
                            <div className="flex rounded-md shadow-sm ring-1 ring-inset ring-gray-300 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-600 sm:max-w-md">
                                <textarea
                                    {...register("arabic_skill_description")}
                                    id="arabic_skill_description"
                                    // onInput={persianCharacterAllowed}
                                    className="block flex-1 border-0 outline-none bg-transparent py-1.5 pr-1 text-gray-900 placeholder:text-gray-400 focus:ring-0 sm:text-sm sm:leading-6"
                                    placeholder="توضیحات"
                                />
                            </div>
                        </div>
                        {errors.arabic_skill_description && (
                            <span className="text-red-500">
                                {errors.arabic_skill_description.message}
                            </span>
                        )}
                    </div>
                    <div className="">
                        <label htmlFor="other_language_description" className="block text-sm font-medium leading-6 text-gray-900">
                            سایر زبان ها توضیحات در مورد میزان تسلط
                        </label>
                        <div className="mt-2">
                            <div className="flex rounded-md shadow-sm ring-1 ring-inset ring-gray-300 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-600 sm:max-w-md">
                                <textarea
                                    {...register("other_language_description")}
                                    id="other_language_description"
                                    // onInput={persianCharacterAllowed}
                                    className="block flex-1 border-0 outline-none bg-transparent py-1.5 pr-1 text-gray-900 placeholder:text-gray-400 focus:ring-0 sm:text-sm sm:leading-6"
                                    placeholder="سایر زبان ها توضیحات در مورد میزان تسلط"
                                />
                            </div>
                        </div>
                        {errors.other_language_description && (
                            <span className="text-red-500">
                                {errors.other_language_description.message}
                            </span>
                        )}
                    </div>
                    <div className="">
                        <label htmlFor="dialects_accents_description" className="block text-sm font-medium leading-6 text-gray-900">
                            آشنایی با گویش ها و لهجه های کشور توضیحات در مورد میزان تسلط
                        </label>
                        <div className="mt-2">
                            <div className="flex rounded-md shadow-sm ring-1 ring-inset ring-gray-300 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-600 sm:max-w-md">
                                <textarea
                                    {...register("dialects_accents_description")}
                                    id="dialects_accents_description"
                                    // onInput={persianCharacterAllowed}
                                    className="block flex-1 border-0 outline-none bg-transparent py-1.5 pr-1 text-gray-900 placeholder:text-gray-400 focus:ring-0 sm:text-sm sm:leading-6"
                                    placeholder="آشنایی با گویش ها و لهجه های کشور توضیحات در مورد میزان تسلط"
                                />
                            </div>
                        </div>
                        {errors.dialects_accents_description && (
                            <span className="text-red-500">
                                {errors.dialects_accents_description.message}
                            </span>
                        )}
                    </div>
                    <div className="">
                        <label htmlFor="other_skills" className="block text-sm font-medium leading-6 text-gray-900">
                            سایر مهارت ها (اعم از ورزشی، هنری، فرهنگی، اجتماعی و ...)
                        </label>
                        <div className="mt-2">
                            <div className="flex rounded-md shadow-sm ring-1 ring-inset ring-gray-300 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-600 sm:max-w-md">
                                <textarea
                                    {...register("other_skills")}
                                    id="other_skills"
                                    // onInput={persianCharacterAllowed}
                                    className="block flex-1 border-0 outline-none bg-transparent py-1.5 pr-1 text-gray-900 placeholder:text-gray-400 focus:ring-0 sm:text-sm sm:leading-6"
                                    placeholder="سایر مهارت ها (اعم از ورزشی، هنری، فرهنگی، اجتماعی و ...)"
                                />
                            </div>
                        </div>
                        {errors.other_skills && (
                            <span className="text-red-500">
                                {errors.other_skills.message}
                            </span>
                        )}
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
                        بعدی
                    </button>
                </div>
            </form>
        </div>
    )
}
