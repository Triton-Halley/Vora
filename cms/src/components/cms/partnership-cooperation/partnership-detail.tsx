"use client"
import { useScopedI18n } from '@/lib/i18n/client';
import { TPCR } from '@/services/api/pcr-api'
import React, { useMemo } from 'react'
import { z } from 'zod'
import {
  Form, FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Input } from '@/components/ui/input';
import Link from 'next/link';
import { IoCloudDownloadOutline } from "react-icons/io5";
import { Checkbox } from '@/components/ui/checkbox';
import GeneratePdf from './generate-pdf';

export interface IPartnershipDetailProps {
  data: TPCR
}

const form_schema = z.object({
  type: z.enum(["partnership", "employment"]).optional(),
  appearance_profile: z.object({
    blood_type: z.enum(["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"]),
    height: z.coerce.number(),
    weight: z.coerce.number(),
    physical_status: z.string().optional(),
    special_disease: z.string().optional(),
    surgical_history: z.string().optional(),
    medications: z.string().optional()
  }).optional(),
  courses: z.array(z.object({
    course_title: z.string(),
    organization_name: z.string(),
    year_of_course: z.coerce.string(),
    duration_of_course: z.string(),
    description: z.string().optional()
  })).optional(),
  education: z.array(z.object({
    degree: z.enum(["زیر دیپلم", "دیپلم", "دانشجو", "کاردانی", "کارشناسی", "کارشناسی ارشد", "دکتر"]),
    field: z.string(),
    university: z.string(),
    startedYear: z.coerce.string(),
    endYear: z.coerce.string(),
    grade: z.coerce.string(),
    description: z.string().optional(),
    certificate: z.instanceof(FileList).optional()
  })).optional(),
  identity: z.object({
    firstName: z.string().optional(),
    lastName: z.string().optional(),
    fatherName: z.string().optional(),
    nationalId: z.string().optional(),
    birthdayDate: z.number().optional(),
    birthLocation: z.string().optional(),
    gender: z.enum(["men", "women"]).optional(),
    religion: z.enum(["Islam", "Zoroastrian", "Klimi", "Assyrian", "christian", "Jew", "others"]).optional(),
    nationality: z.enum(["iranian", "foreign"]).optional(),
    avatar: z
      .instanceof(FileList).optional()
  }).optional(),
  job_information: z.object({
    start_availability_date: z.number().optional(),
    current_hospital_staff: z.boolean().optional(),
    previous_hospital_experience: z.boolean().optional(),
    currently_employed: z.boolean().optional(),
    willing_to_work_at_two_places: z.boolean().optional(),
    retired_or_bought_out: z.boolean().optional(),
    military_person: z.boolean().optional(),
    type_insurance: z.string().optional(),
    total_year_of_insurance: z.coerce.number().optional(),
    has_insurance_history: z.boolean().optional(),
  }).optional(),
  job_record: z.array(z.object({
    company_name: z.string(),
    position: z.string(),
    started_year: z.coerce.number(),
    ended_year: z.coerce.number(),
    termination_reason: z.string(),
    description: z.string().optional(),
    noWorkExperience: z.boolean().default(false).optional()
  })).optional(),
  personal_information: z.object({
    marital: z.object({
      status: z.enum(["مجرد", "متاهل", "متارکه", "فوت همسر"]),
      partner_name: z.string().optional(),
      partner_education: z.enum(["زیر دیپلم", "دیپلم", "دانشجو", "کاردانی", "کارشناسی", "کارشناسی ارشد", "دکتر"]).optional(),
      partner_job: z.string().optional(),
      partner_workspace: z.string().optional(),
      num_of_children: z.coerce.number().optional()

    }).optional(),
    militaryServiceStatus: z.enum(["کارت پایان خدمت", "در حال خدمت", "معافیت تحصیلی", "معافیت دائم", "انجام نشده"]).optional(),
    fatherEducation: z.enum(["زیر دیپلم", "دیپلم", "دانشجو", "کاردانی", "کارشناسی", "کارشناسی ارشد", "دکتر"]).optional(),
    fatherJob: z.string().optional(),
    motherEducation: z.enum(["زیر دیپلم", "دیپلم", "دانشجو", "کاردانی", "کارشناسی", "کارشناسی ارشد", "دکتر"]).optional(),
    motherJob: z.string().optional(),
    residenceStatus: z.enum(["منزل شخصی", "منزل والدین", "منزل استیجاری", "سایر"]).optional(),
    cityOfResidence: z.enum(["تهران", "البرز", "سایر شهرستان های استان تهران", "خارج از تهران"]).optional(),
    addressOfResidence: z.string().optional(),
    homeTel: z.coerce.number().optional(),
    durationAtCurrentResidence: z.string().optional(),
  }).optional(),
  referer_persons: z.array(z.object({
    first_name: z.string(),
    last_name: z.string(),
    relation: z.string(),
    duration_of_acquaintance: z.string(),
    type_of_acquaintance: z.enum(["مستقیم", "با واسطه"]),
    job: z.string(),
    workplace_name: z.string(),
    tel: z.coerce.number()
  })).optional(),
  relations: z.object({
    relation_one_first_name: z.string(),
    relation_one_last_name: z.string(),
    relation_one_type_of_relation: z.string(),
    relation_one_job: z.string(),
    relation_one_workspace_name: z.string(),
    relation_one_phone: z.coerce.string(),
    relation_two_first_name: z.string(),
    relation_two_last_name: z.string(),
    relation_two_type_of_relation: z.string(),
    relation_two_job: z.string(),
    relation_two_workspace_name: z.string(),
    relation_two_phone: z.coerce.string(),
  }).optional(),
  request_position: z.array(z.object({
    job_field: z.enum(["پشتیبانی", "درمانی", "پاراکلینیک"]),
    job_requested: z.enum(["MRI", "آزمایشگاه", "پزشکی هسته ای", "تایپیست", "تصویر برداری", "تکنسین داروئی",
      "داروخانه", "رادیو تراپی", "فیزیوتراپی", "سایر",
      "اداری", "امور مالی", "انبار", "انتظامات", "انفورماتیک", "بهبود کیفیت", "بهداشت حرفه ای", "بهداشت محیط",
      "بیمه گری", "پذیرش", "تاسیسات", "تجهیزات پزشکی", "ترخیص", "تغذیه", "تکنسین CSR", "تلفن خانه", "خدمات (کاخداری)",
      "رختشویخانه (لاندری)", "روابط عمومی", "صندوق", "فیلمبرداری", "گازهای طبی", "متصدی پارکینگ", "مدارک پزشکی", "مدیریت",
      "مسئول دفتری", "منابع انسانی", "منشی پشتیبانی", "منشی درمانی", "مهماندار", "پزشک", "تکنسین اتاق عمل", "تکنسین بیهوشی",
      "سرپرستار", "سوپروایزر", "کارشناس اتاق عمل", "کارشناس بیهوشی", "کارشناس پرستاری", "کارشناس مامایی", "کمک بهیار"]),
    description: z.string().optional(),
    job_type: z.enum(["تمام وقت", "پاره وقت"]),
    requested_salary: z.string().optional(),
    plan_end: z.object({
      hasPlanEnd: z.boolean(),
      plan_end_code: z.coerce.number().optional(),
      plan_end_date: z.coerce.number().optional(),
      plan_end_certificate: z.instanceof(FileList).optional()
    }).optional(),
    requested_shift: z.string().optional()
  })).optional(),
  requested_stock: z.object({
    stock_type: z.enum(["1"]),
    stock_value: z.coerce.number()
  }).optional(),
  skills: z.object({
    computer_skill: z.enum(["عدم آشنایی", "ضعیف", "متوسط", "خوب", "خیلی خوب", "عالی"]),
    word_skill: z.enum(["عدم آشنایی", "ضعیف", "متوسط", "خوب", "خیلی خوب", "عالی"]),
    excel_skill: z.enum(["عدم آشنایی", "ضعیف", "متوسط", "خوب", "خیلی خوب", "عالی"]),
    powerpoint_skill: z.enum(["عدم آشنایی", "ضعیف", "متوسط", "خوب", "خیلی خوب", "عالی"]),
    rahkaran_sofware_skill: z.enum(["عدم آشنایی", "ضعیف", "متوسط", "خوب", "خیلی خوب", "عالی"]),
    kasra_software_skill: z.enum(["عدم آشنایی", "ضعیف", "متوسط", "خوب", "خیلی خوب", "عالی"]),
    didgah_software_skill: z.enum(["عدم آشنایی", "ضعیف", "متوسط", "خوب", "خیلی خوب", "عالی"]),
    his_software_skill: z.enum(["عدم آشنایی", "ضعیف", "متوسط", "خوب", "خیلی خوب", "عالی"]),
    other_computer_skills: z.string().optional(),
    english_skill: z.enum(["عدم آشنایی", "ضعیف", "متوسط", "خوب", "خیلی خوب", "عالی"]),
    english_skill_description: z.string().optional(),
    english_certificate: z.enum(["", "IELTS", "TOFEL", "TOLIMO", "MCHE"]).optional(),
    arabic_skill: z.enum(["عدم آشنایی", "ضعیف", "متوسط", "خوب", "خیلی خوب", "عالی"]),
    arabic_skill_description: z.string().optional(),
    other_language_description: z.string().optional(),
    dialects_accents_description: z.string().optional(),
    other_skills: z.string().optional(),
  }).optional()
})

export type TFormPartnershipDetail = z.infer<typeof form_schema>
export default function PartnershipDetail(props: IPartnershipDetailProps) {
  const scopeT = useScopedI18n("dashboard");
  const data = props.data.application;
  const defaultValues: TFormPartnershipDetail = useMemo(() => ({
    type: data.type,
    identity: {
      firstName: data.firstName,
      lastName: data.lastName,
      fatherName: data.fatherName,
      birthdayDate: data.birthdayDate,
      birthLocation: data.birthLocation,
      gender: data.gender,
      nationalId: data.nationalId,
      nationality: data.nationality,
      religion: data.religion
    },
    job_information: {
      current_hospital_staff: data.job_information.current_hospital_staff,
      start_availability_date: data.job_information.start_availability_date,
      previous_hospital_experience: data.job_information.previous_hospital_experience,
      currently_employed: data.job_information.currently_employed,
      willing_to_work_at_two_places: data.job_information.willing_to_work_at_two_places,
      retired_or_bought_out: data.job_information.retired_or_bought_out,
      military_person: data.job_information.military_person,
      type_insurance: data.job_information.type_insurance,
      total_year_of_insurance: data.job_information.total_year_of_insurance,
      has_insurance_history: data.job_information.has_insurance_history
    },
    // personal_information: {
    //   marital: {
    //     // status: data.personal_information.marital.status
    //   }
    // }
  }), [props.data])
  const form = useForm<TFormPartnershipDetail>({
    resolver: zodResolver(form_schema),
    defaultValues
  });
  console.log(scopeT("partnership.form.headers.Identity"))
  return (
    <div>
      <GeneratePdf data={props.data} />
      <Form {...form} >
        <form>
          <div className='my-5'>
            <FormField control={form.control} name='type' disabled render={({ field }) => (
              <FormItem className='w-full'>
                <FormLabel>{scopeT("partnership.form.labels.type")}</FormLabel>
                <FormControl>
                  <div className='rounded-full py-2 px-2 border flex items-center'>{field.value}</div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}>
            </FormField>
          </div>
          <div>
            <h4 className='text-bold text-xl'>{scopeT("partnership.form.headers.Identity")}</h4>
          </div>
          <div className='grid grid-cols-4 gap-5 p-5'>
            <div>
              <FormField control={form.control} name='identity.firstName' disabled render={({ field }) => (
                <FormItem className='w-full'>
                  <FormLabel>{scopeT("partnership.form.labels.firstName")}</FormLabel>
                  <FormControl>
                    <div className='rounded-full py-2 px-2 border flex items-center'>{field.value}</div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}>
              </FormField>
            </div>
            <div>
              <FormField control={form.control} name='identity.lastName' disabled render={({ field }) => (
                <FormItem className='w-full'>
                  <FormLabel>{scopeT("partnership.form.labels.lastName")}</FormLabel>
                  <FormControl>
                    <div className='rounded-full py-2 px-2 border flex items-center'>{field.value}</div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}>
              </FormField>
            </div>
            <div>
              <FormField control={form.control} name='identity.fatherName' disabled render={({ field }) => (
                <FormItem className='w-full'>
                  <FormLabel>{scopeT("partnership.form.labels.fatherName")}</FormLabel>
                  <FormControl>
                    <div className='rounded-full py-2 px-2 border flex items-center'>{field.value}</div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}>
              </FormField>
            </div>
            <div>
              <FormField control={form.control} name='identity.nationalId' disabled render={({ field }) => (
                <FormItem className='w-full'>
                  <FormLabel>{scopeT("partnership.form.labels.nationalId")}</FormLabel>
                  <FormControl>
                    <div className='rounded-full py-2 px-2 border flex items-center'>{field.value}</div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}>
              </FormField>
            </div>
            <div>
              <FormField control={form.control} name='identity.birthdayDate' disabled render={({ field }) => (
                <FormItem className='w-full'>
                  <FormLabel>{scopeT("partnership.form.labels.birthdayDate")}</FormLabel>
                  <FormControl>
                    <div className='rounded-full py-2 px-2 border flex items-center'>{field.value ? new Date(field.value).toLocaleDateString() : ""}</div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}>
              </FormField>
            </div>
            <div>
              <FormField control={form.control} name='identity.birthLocation' disabled render={({ field }) => (
                <FormItem className='w-full'>
                  <FormLabel>{scopeT("partnership.form.labels.birthLocation")}</FormLabel>
                  <FormControl>
                    <div className='rounded-full py-2 px-2 border flex items-center'>{field.value}</div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}>
              </FormField>
            </div>
            <div>
              <FormField control={form.control} name='identity.gender' disabled render={({ field }) => (
                <FormItem className='w-full'>
                  <FormLabel>{scopeT("partnership.form.labels.gender")}</FormLabel>
                  <FormControl>
                    <div className='rounded-full py-2 px-2 border flex items-center'>{field.value}</div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}>
              </FormField>
            </div>
            <div>
              <FormField control={form.control} name='identity.religion' disabled render={({ field }) => (
                <FormItem className='w-full'>
                  <FormLabel>{scopeT("partnership.form.labels.religion")}</FormLabel>
                  <FormControl>
                    <div className='rounded-full py-2 px-2 border flex items-center'>{field.value}</div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}>
              </FormField>
            </div>
            <div>
              <FormField control={form.control} name='identity.nationality' disabled render={({ field }) => (
                <FormItem className='w-full'>
                  <FormLabel>{scopeT("partnership.form.labels.nationality")}</FormLabel>
                  <FormControl>
                    <div className='rounded-full py-2 px-2 border flex items-center'>{field.value}</div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}>
              </FormField>
            </div>
            {/* avatar */}
            {/* <div>
            <FormField control={form.control} name='identity.avatar' disabled render={({ field }) => (
              <FormItem className='w-full'>
                <FormLabel>{scopeT("partnership.form.labels.avatar")}</FormLabel>
                <FormControl>
                  <Input placeholder={scopeT("partnership.form.labels.avatar")} type='file' {...field} className='rounded-full py-5 px-2 bg-white' />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}>
            </FormField>
          </div> */}

          </div>
          <div>
            <h4 className='text-bold text-xl' >{scopeT("partnership.form.headers.personal_information")}</h4>
          </div>

          <div className='grid grid-cols-4 gap-5 p-5'>
            <div>
              <FormField control={form.control} name='personal_information.marital.status' disabled render={({ field }) => (
                <FormItem className='w-full'>
                  <FormLabel>{scopeT("partnership.form.labels.marital_status")}</FormLabel>
                  <FormControl>
                    <div className='rounded-full py-2 px-2 border flex items-center'>متاهل</div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}>
              </FormField>
            </div>
            <div>
              <FormField control={form.control} name='personal_information.marital.partner_name' disabled render={({ field }) => (
                <FormItem className='w-full'>
                  <FormLabel>{scopeT("partnership.form.labels.partner_name")}</FormLabel>
                  <FormControl>
                    <div className='rounded-full py-2 px-2 border flex items-center'>{field.value}</div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}>
              </FormField>
            </div>
            <div>
              <FormField control={form.control} name='personal_information.marital.partner_education' disabled render={({ field }) => (
                <FormItem className='w-full'>
                  <FormLabel>{scopeT("partnership.form.labels.partner_education")}</FormLabel>
                  <FormControl>
                    <div className='rounded-full py-2 px-2 border flex items-center'>{field.value}</div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}>
              </FormField>
            </div>
            <div>
              <FormField control={form.control} name='personal_information.marital.partner_job' disabled render={({ field }) => (
                <FormItem className='w-full'>
                  <FormLabel>{scopeT("partnership.form.labels.partner_job")}</FormLabel>
                  <FormControl>
                    <div className='rounded-full py-2 px-2 border flex items-center'>{field.value}</div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}>
              </FormField>
            </div>
            <div>
              <FormField control={form.control} name='personal_information.marital.partner_workspace' disabled render={({ field }) => (
                <FormItem className='w-full'>
                  <FormLabel>{scopeT("partnership.form.labels.partner_workspace")}</FormLabel>
                  <FormControl>
                    <div className='rounded-full py-2 px-2 border flex items-center'>{field.value}</div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}>
              </FormField>
            </div>
            <div>
              <FormField control={form.control} name='personal_information.marital.num_of_children' disabled render={({ field }) => (
                <FormItem className='w-full'>
                  <FormLabel>{scopeT("partnership.form.labels.num_of_children")}</FormLabel>
                  <FormControl>
                    <div className='rounded-full py-2 px-2 border flex items-center'>{field.value}</div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}>
              </FormField>
            </div>
            <div>
              <FormField control={form.control} name='personal_information.militaryServiceStatus' disabled render={({ field }) => (
                <FormItem className='w-full'>
                  <FormLabel>{scopeT("partnership.form.labels.militaryServiceStatus")}</FormLabel>
                  <FormControl>
                    <div className='rounded-full py-2 px-2 border flex items-center'>{field.value}</div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}>
              </FormField>
            </div>
            <div>
              <FormField control={form.control} name='personal_information.fatherEducation' disabled render={({ field }) => (
                <FormItem className='w-full'>
                  <FormLabel>{scopeT("partnership.form.labels.fatherEducation")}</FormLabel>
                  <FormControl>
                    <div className='rounded-full py-2 px-2 border flex items-center'>{field.value}</div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}>
              </FormField>
            </div>
            <div>
              <FormField control={form.control} name='personal_information.fatherJob' disabled render={({ field }) => (
                <FormItem className='w-full'>
                  <FormLabel>{scopeT("partnership.form.labels.fatherJob")}</FormLabel>
                  <FormControl>
                    <div className='rounded-full py-2 px-2 border flex items-center'>{field.value}</div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}>
              </FormField>
            </div>
            <div>
              <FormField control={form.control} name='personal_information.motherEducation' disabled render={({ field }) => (
                <FormItem className='w-full'>
                  <FormLabel>{scopeT("partnership.form.labels.motherEducation")}</FormLabel>
                  <FormControl>
                    <div className='rounded-full py-2 px-2 border flex items-center'>{field.value}</div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}>
              </FormField>
            </div>
            <div>
              <FormField control={form.control} name='personal_information.motherJob' disabled render={({ field }) => (
                <FormItem className='w-full'>
                  <FormLabel>{scopeT("partnership.form.labels.motherJob")}</FormLabel>
                  <FormControl>
                    <div className='rounded-full py-2 px-2 border flex items-center'>{field.value}</div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}>
              </FormField>
            </div>
            <div>
              <FormField control={form.control} name='personal_information.residenceStatus' disabled render={({ field }) => (
                <FormItem className='w-full'>
                  <FormLabel>{scopeT("partnership.form.labels.residenceStatus")}</FormLabel>
                  <FormControl>
                    <div className='rounded-full py-2 px-2 border flex items-center'>{field.value}</div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}>
              </FormField>
            </div>
            <div>
              <FormField control={form.control} name='personal_information.cityOfResidence' disabled render={({ field }) => (
                <FormItem className='w-full'>
                  <FormLabel>{scopeT("partnership.form.labels.cityOfResidence")}</FormLabel>
                  <FormControl>
                    <div className='rounded-full py-2 px-2 border flex items-center'>{field.value}</div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}>
              </FormField>
            </div>
            <div>
              <FormField control={form.control} name='personal_information.addressOfResidence' disabled render={({ field }) => (
                <FormItem className='w-full'>
                  <FormLabel>{scopeT("partnership.form.labels.addressOfResidence")}</FormLabel>
                  <FormControl>
                    <div className='rounded-full py-2 px-2 border flex items-center'>{field.value}</div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}>
              </FormField>
            </div>
            <div>
              <FormField control={form.control} name='personal_information.homeTel' disabled render={({ field }) => (
                <FormItem className='w-full'>
                  <FormLabel>{scopeT("partnership.form.labels.homeTel")}</FormLabel>
                  <FormControl>
                    <div className='rounded-full py-2 px-2 border flex items-center'>{field.value}</div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}>
              </FormField>
            </div>
            <div>
              <FormField control={form.control} name='personal_information.durationAtCurrentResidence' disabled render={({ field }) => (
                <FormItem className='w-full'>
                  <FormLabel>{scopeT("partnership.form.labels.durationAtCurrentResidence")}</FormLabel>
                  <FormControl>
                    <div className='rounded-full py-2 px-2 border flex items-center'>{field.value}</div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}>
              </FormField>
            </div>
          </div>

          <div>
            <h4 className='text-bold text-xl' >{scopeT("partnership.form.headers.education")}</h4>
          </div>
          <div className='p-5'>
            <div className="mt-8 flow-root">
              <div className="-mx-4 -my-2 overflow-x-auto sm:-mx-6 lg:-mx-8">
                <div className="inline-block min-w-full py-2 align-middle sm:px-6 lg:px-8">
                  <div className="overflow-hidden shadow ring-1 ring-black ring-opacity-5 sm:rounded-lg">
                    <table className="min-w-full divide-y divide-gray-300">
                      <thead className="bg-gray-50">
                        <tr>
                          <th scope="col" className="py-3.5 pl-4 pr-3 text-center text-sm font-semibold text-gray-900 sm:pl-6">
                            {scopeT("partnership.form.labels.degree")}
                          </th>
                          <th scope="col" className="px-3 py-3.5 text-center text-sm font-semibold text-gray-900">
                            {scopeT("partnership.form.labels.field")}
                          </th>
                          <th scope="col" className="px-3 py-3.5 text-center text-sm font-semibold text-gray-900">
                            {scopeT("partnership.form.labels.university")}
                          </th>
                          <th scope="col" className="px-3 py-3.5 text-center text-sm font-semibold text-gray-900">
                            {scopeT("partnership.form.labels.startedYear")}
                          </th>
                          <th scope="col" className="py-3.5 pl-4 pr-3 text-center text-sm font-semibold text-gray-900 sm:pl-6">
                            {scopeT("partnership.form.labels.endYear")}
                          </th>
                          <th scope="col" className="px-3 py-3.5 text-center text-sm font-semibold text-gray-900">
                            {scopeT("partnership.form.labels.grade")}
                          </th>
                          <th scope="col" className="px-3 py-3.5 text-center text-sm font-semibold text-gray-900">
                            {scopeT("partnership.form.labels.description")}
                          </th>
                          <th scope="col" className="px-3 py-3.5 text-center text-sm font-semibold text-gray-900">
                            {scopeT("partnership.form.labels.certificate")}
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-200 bg-white">
                        {data.education.map((edu, i) => (
                          <tr key={`education-table-list-${i}`} className=''>
                            <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6 text-center">
                              {edu.degree}
                            </td>
                            <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 text-center">{edu.field}</td>
                            <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 text-center">{edu.university}</td>
                            <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 text-center">{edu.startedYear}</td>
                            <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 text-center">{edu.endYear}</td>
                            <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 text-center">{edu.grade}</td>
                            <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 text-center">{edu.description}</td>
                            <td className="relative whitespace-nowrap py-4 pl-3 pr-4 text-sm font-medium sm:pr-6 flex justify-center">
                              {edu.certificate ? <Link href={edu.certificate.url} target='_blank' className="text-indigo-600 hover:text-indigo-900 text-center">
                                <IoCloudDownloadOutline className='w-6 h-6 text-center' />
                              </Link> : <>-</>}

                            </td>
                          </tr>
                        ))}
                      </tbody>
                      {/* handle pagination */}
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h4 className='text-bold text-xl' >{scopeT("partnership.form.headers.appearance_profile")}</h4>
          </div>
          <div className='grid grid-cols-4 gap-5 p-5'>
            <div>
              <FormField control={form.control} name='appearance_profile.blood_type' disabled render={({ field }) => (
                <FormItem className='w-full'>
                  <FormLabel>{scopeT("partnership.form.labels.blood_type")}</FormLabel>
                  <FormControl>
                    <div className='rounded-full py-2 px-2 border flex items-center'>{field.value}</div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}>
              </FormField>
            </div>
            <div>
              <FormField control={form.control} name='appearance_profile.height' disabled render={({ field }) => (
                <FormItem className='w-full'>
                  <FormLabel>{scopeT("partnership.form.labels.height")}</FormLabel>
                  <FormControl>
                    <div className='rounded-full py-2 px-2 border flex items-center'>{field.value}</div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}>
              </FormField>
            </div>
            <div>
              <FormField control={form.control} name='appearance_profile.weight' disabled render={({ field }) => (
                <FormItem className='w-full'>
                  <FormLabel>{scopeT("partnership.form.labels.weight")}</FormLabel>
                  <FormControl>
                    <div className='rounded-full py-2 px-2 border flex items-center'>{field.value}</div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}>
              </FormField>
            </div>
            <div>
              <FormField control={form.control} name='appearance_profile.physical_status' disabled render={({ field }) => (
                <FormItem className='w-full'>
                  <FormLabel>{scopeT("partnership.form.labels.physical_status")}</FormLabel>
                  <FormControl>
                    <div className='rounded-full py-2 px-2 border flex items-center'>{field.value}</div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}>
              </FormField>
            </div>
            <div>
              <FormField control={form.control} name='appearance_profile.special_disease' disabled render={({ field }) => (
                <FormItem className='w-full'>
                  <FormLabel>{scopeT("partnership.form.labels.special_disease")}</FormLabel>
                  <FormControl>
                    <div className='rounded-full py-2 px-2 border flex items-center'>{field.value}</div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}>
              </FormField>
            </div>
            <div>
              <FormField control={form.control} name='appearance_profile.surgical_history' disabled render={({ field }) => (
                <FormItem className='w-full'>
                  <FormLabel>{scopeT("partnership.form.labels.surgical_history")}</FormLabel>
                  <FormControl>
                    <div className='rounded-full py-2 px-2 border flex items-center'>{field.value}</div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}>
              </FormField>
            </div>
            <div>
              <FormField control={form.control} name='appearance_profile.medications' disabled render={({ field }) => (
                <FormItem className='w-full'>
                  <FormLabel>{scopeT("partnership.form.labels.medications")}</FormLabel>
                  <FormControl>
                    <div className='rounded-full py-2 px-2 border flex items-center'>{field.value}</div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}>
              </FormField>
            </div>
          </div>


          <div>
            <h4 className='text-bold text-xl' >{scopeT("partnership.form.headers.courses")}</h4>
          </div>
          <div className='p-5'>
            <div className="mt-8 flow-root">
              <div className="-mx-4 -my-2 overflow-x-auto sm:-mx-6 lg:-mx-8">
                <div className="inline-block min-w-full py-2 align-middle sm:px-6 lg:px-8">
                  <div className="overflow-hidden shadow ring-1 ring-black ring-opacity-5 sm:rounded-lg">
                    <table className="min-w-full divide-y divide-gray-300">
                      <thead className="bg-gray-50">
                        <tr>
                          <th scope="col" className="py-3.5 pl-4 pr-3 text-center text-sm font-semibold text-gray-900 sm:pl-6">
                            {scopeT("partnership.form.labels.course_title")}
                          </th>
                          <th scope="col" className="px-3 py-3.5 text-center text-sm font-semibold text-gray-900">
                            {scopeT("partnership.form.labels.organization_name")}
                          </th>
                          <th scope="col" className="px-3 py-3.5 text-center text-sm font-semibold text-gray-900">
                            {scopeT("partnership.form.labels.year_of_course")}
                          </th>
                          <th scope="col" className="px-3 py-3.5 text-center text-sm font-semibold text-gray-900">
                            {scopeT("partnership.form.labels.description")}
                          </th>
                        </tr>
                      </thead>
                      {/* <tbody className="divide-y divide-gray-200 bg-white">
                        {data.education.map((edu, i) => (
                          <tr key={`courses-table-list-${i}`} className=''>
                            <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6 text-center">
                              {edu.degree}
                            </td>
                            <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 text-center">{edu.field}</td>
                            <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 text-center">{edu.university}</td>
                            <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 text-center">{edu.startedYear}</td>
                            <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 text-center">{edu.endYear}</td>
                            <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 text-center">{edu.grade}</td>
                            <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 text-center">{edu.description}</td>
                            <td className="relative whitespace-nowrap py-4 pl-3 pr-4 text-sm font-medium sm:pr-6 flex justify-center">
                              {edu.certificate ? <Link href={edu.certificate.url} target='_blank' className="text-indigo-600 hover:text-indigo-900 text-center">
                                <IoCloudDownloadOutline className='w-6 h-6 text-center' />
                              </Link> : <>-</>}

                            </td>
                          </tr>
                        ))}
                      </tbody> */}
                      {/* handle pagination */}
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </div>


          <div>
            <h4 className='text-bold text-xl' >{scopeT("partnership.form.headers.job_information")}</h4>
          </div>
          <div className='grid grid-cols-4 gap-5 p-5'>
            <div>
              <FormField control={form.control} name='job_information.start_availability_date' disabled render={({ field }) => (
                <FormItem className='w-full'>
                  <FormLabel>{scopeT("partnership.form.labels.start_availability_date")}</FormLabel>
                  <FormControl>
                    <div className='rounded-full py-2 px-2 border flex items-center'>{field.value}</div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}>
              </FormField>
            </div>
            <div className='self-end'>
              <FormField control={form.control} name='job_information.current_hospital_staff' disabled render={({ field }) => (
                <FormItem className='w-full flex items-end gap-2 justify-center'>
                  <FormLabel>{scopeT("partnership.form.labels.current_hospital_staff")}</FormLabel>
                  <FormControl>
                    <Checkbox checked={field.value} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}>
              </FormField>
            </div>
            <div className='self-end'>
              <FormField control={form.control} name='job_information.previous_hospital_experience' disabled render={({ field }) => (
                <FormItem className='w-full flex items-end gap-2 justify-center'>
                  <FormLabel>{scopeT("partnership.form.labels.previous_hospital_experience")}</FormLabel>
                  <FormControl>
                    <Checkbox checked={field.value} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}>
              </FormField>
            </div>
            <div className='self-end'>
              <FormField control={form.control} name='job_information.currently_employed' disabled render={({ field }) => (
                <FormItem className='w-full flex items-end gap-2 justify-center'>
                  <FormLabel>{scopeT("partnership.form.labels.currently_employed")}</FormLabel>
                  <FormControl>
                    <Checkbox checked={field.value} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}>
              </FormField>
            </div>
            <div className='self-end'>
              <FormField control={form.control} name='job_information.willing_to_work_at_two_places' disabled render={({ field }) => (
                <FormItem className='w-full flex items-end gap-2'>
                  <FormLabel>{scopeT("partnership.form.labels.willing_to_work_at_two_places")}</FormLabel>
                  <FormControl>
                    <Checkbox checked={field.value} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}>
              </FormField>
            </div>
            <div className='self-end'>
              <FormField control={form.control} name='job_information.retired_or_bought_out' disabled render={({ field }) => (
                <FormItem className='w-full flex items-end gap-2 justify-center'>
                  <FormLabel>{scopeT("partnership.form.labels.retired_or_bought_out")}</FormLabel>
                  <FormControl>
                    <Checkbox checked={field.value} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}>
              </FormField>
            </div>
            <div className='self-end'>
              <FormField control={form.control} name='job_information.military_person' disabled render={({ field }) => (
                <FormItem className='w-full flex items-end gap-2 justify-center'>
                  <FormLabel>{scopeT("partnership.form.labels.military_person")}</FormLabel>
                  <FormControl>
                    <Checkbox checked={field.value} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}>
              </FormField>
            </div>
            <div className='self-end'>
              <FormField control={form.control} name='job_information.type_insurance' disabled render={({ field }) => (
                <FormItem className='w-full'>
                  <FormLabel>{scopeT("partnership.form.labels.type_insurance")}</FormLabel>
                  <FormControl>
                    <div className='rounded-full py-2 px-2 border flex items-center'>{field.value}</div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}>
              </FormField>
            </div>
            <div className='self-end'>
              <FormField control={form.control} name='job_information.total_year_of_insurance' disabled render={({ field }) => (
                <FormItem className='w-full'>
                  <FormLabel>{scopeT("partnership.form.labels.total_year_of_insurance")}</FormLabel>
                  <FormControl>
                    <div className='rounded-full py-2 px-2 border flex items-center'>{field.value}</div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}>
              </FormField>
            </div>
            <div className='self-end'>
              <FormField control={form.control} name='job_information.has_insurance_history' disabled render={({ field }) => (
                <FormItem className='w-full flex items-end gap-2 justify-center'>
                  <FormLabel>{scopeT("partnership.form.labels.has_insurance_history")}</FormLabel>
                  <FormControl>
                    <Checkbox checked={field.value} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}>
              </FormField>
            </div>
          </div>



          <div>
            <h4 className='text-bold text-xl' >{scopeT("partnership.form.headers.job_record")}</h4>
          </div>
          <div className='p-5'>
            <div className="mt-8 flow-root">
              <div className="-mx-4 -my-2 overflow-x-auto sm:-mx-6 lg:-mx-8">
                <div className="inline-block min-w-full py-2 align-middle sm:px-6 lg:px-8">
                  <div className="overflow-hidden shadow ring-1 ring-black ring-opacity-5 sm:rounded-lg">
                    <table className="min-w-full divide-y divide-gray-300">
                      <thead className="bg-gray-50">
                        <tr>
                          <th scope="col" className="py-3.5 pl-4 pr-3 text-center text-sm font-semibold text-gray-900 sm:pl-6">
                            {scopeT("partnership.form.labels.company_name")}
                          </th>
                          <th scope="col" className="px-3 py-3.5 text-center text-sm font-semibold text-gray-900">
                            {scopeT("partnership.form.labels.position")}
                          </th>
                          <th scope="col" className="px-3 py-3.5 text-center text-sm font-semibold text-gray-900">
                            {scopeT("partnership.form.labels.startedYear")}
                          </th>
                          <th scope="col" className="px-3 py-3.5 text-center text-sm font-semibold text-gray-900">
                            {scopeT("partnership.form.labels.endYear")}
                          </th>
                          <th scope="col" className="px-3 py-3.5 text-center text-sm font-semibold text-gray-900">
                            {scopeT("partnership.form.labels.termination_reason")}
                          </th>
                          <th scope="col" className="px-3 py-3.5 text-center text-sm font-semibold text-gray-900">
                            {scopeT("partnership.form.labels.description")}
                          </th>
                          <th scope="col" className="px-3 py-3.5 text-center text-sm font-semibold text-gray-900">
                            {scopeT("partnership.form.labels.noWorkExperience")}
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-200 bg-white">
                        {data?.job_record.map((job, i) => (
                          <tr key={`job_record-table-list-${i}`} className=''>
                            <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6 text-center">
                              {job.company_name}
                            </td>
                            <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 text-center">{job.position}</td>
                            <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 text-center">{job.started_year}</td>
                            <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 text-center">{job.ended_year}</td>
                            <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 text-center">{job.termination_reason}</td>
                            <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 text-center">{job.description}</td>
                            <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 text-center">{job.noWorkExperience}</td>
                          </tr>
                        ))}
                      </tbody>
                      {/* handle pagination */}
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </div>



          <div>
            <h4 className='text-bold text-xl' >{scopeT("partnership.form.headers.request_position")}</h4>
          </div>
          <div className='p-5'>
            <div className="mt-8 flow-root">
              <div className="-mx-4 -my-2 overflow-x-auto sm:-mx-6 lg:-mx-8">
                <div className="inline-block min-w-full py-2 align-middle sm:px-6 lg:px-8">
                  <div className="overflow-hidden shadow ring-1 ring-black ring-opacity-5 sm:rounded-lg">
                    <table className="min-w-full divide-y divide-gray-300">
                      <thead className="bg-gray-50">
                        <tr>
                          <th scope="col" className="py-3.5 pl-4 pr-3 text-center text-sm font-semibold text-gray-900 sm:pl-6">
                            {scopeT("partnership.form.labels.job_field")}
                          </th>
                          <th scope="col" className="px-3 py-3.5 text-center text-sm font-semibold text-gray-900">
                            {scopeT("partnership.form.labels.job_requested")}
                          </th>
                          <th scope="col" className="px-3 py-3.5 text-center text-sm font-semibold text-gray-900">
                            {scopeT("partnership.form.labels.job_type")}
                          </th>
                          <th scope="col" className="px-3 py-3.5 text-center text-sm font-semibold text-gray-900">
                            {scopeT("partnership.form.labels.requested_salary")}
                          </th>
                          <th scope="col" className="px-3 py-3.5 text-center text-sm font-semibold text-gray-900">
                            {scopeT("partnership.form.labels.requested_shift")}
                          </th>
                          <th scope="col" className="px-3 py-3.5 text-center text-sm font-semibold text-gray-900">
                            {scopeT("partnership.form.labels.description")}
                          </th>
                          <th scope="col" className="px-3 py-3.5 text-center text-sm font-semibold text-gray-900">
                            {scopeT("partnership.form.labels.plan_end_code")}
                          </th>
                          <th scope="col" className="px-3 py-3.5 text-center text-sm font-semibold text-gray-900">
                            {scopeT("partnership.form.labels.plan_end_date")}
                          </th>
                          <th scope="col" className="px-3 py-3.5 text-center text-sm font-semibold text-gray-900">
                            {scopeT("partnership.form.labels.plan_end_certificate")}
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-200 bg-white">
                        {data?.request_position?.map((pos, i) => (
                          <tr key={`request_position-table-list-${i}`} className=''>
                            <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6 text-center">
                              {pos.job_field}
                            </td>
                            <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 text-center">{pos.job_requested}</td>
                            <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 text-center">{pos.job_type}</td>
                            <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 text-center">{pos.requested_salary}</td>
                            <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 text-center">{pos.requested_shift}</td>
                            <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 text-center">{pos.description}</td>
                            <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 text-center">{pos.plan_end.plan_end_code}</td>
                            <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 text-center">{pos.plan_end.plan_end_date}</td>
                            <td className="relative whitespace-nowrap py-4 pl-3 pr-4 text-sm font-medium sm:pr-6 flex justify-center">
                              {pos.plan_end.plan_end_certificate ? <Link href={pos.plan_end.plan_end_certificate.url} target='_blank' className="text-indigo-600 hover:text-indigo-900 text-center">
                                <IoCloudDownloadOutline className='w-6 h-6 text-center' />
                              </Link> : <>-</>}

                            </td>
                          </tr>
                        ))}
                      </tbody>
                      {/* handle pagination */}
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div>
            <h4 className='text-bold text-xl' >{scopeT("partnership.form.headers.requested_stock")}</h4>
          </div>
          <div className='grid grid-cols-2 gap-5 p-5'>
            <div>
              <FormField control={form.control} name='requested_stock.stock_type' disabled render={({ field }) => (
                <FormItem className='w-full'>
                  <FormLabel>{scopeT("partnership.form.labels.stock_type")}</FormLabel>
                  <FormControl>
                    <div className='rounded-full py-2 px-2 border flex items-center'>{field.value}</div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}>
              </FormField>
            </div>
            <div>
              <FormField control={form.control} name='requested_stock.stock_value' disabled render={({ field }) => (
                <FormItem className='w-full'>
                  <FormLabel>{scopeT("partnership.form.labels.stock_value")}</FormLabel>
                  <FormControl>
                    <div className='rounded-full py-2 px-2 border flex items-center'>{field.value}</div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}>
              </FormField>
            </div>
          </div>

          <div>
            <h4 className='text-bold text-xl' >{scopeT("partnership.form.headers.skills")}</h4>
          </div>
          <div className='grid grid-cols-4 gap-5 p-5'>
            <div>
              <FormField control={form.control} name='skills.computer_skill' disabled render={({ field }) => (
                <FormItem className='w-full'>
                  <FormLabel>{scopeT("partnership.form.labels.computer_skill")}</FormLabel>
                  <FormControl>
                    <div className='rounded-full py-2 px-2 border flex items-center'>{field.value}</div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}>
              </FormField>
            </div>
            <div>
              <FormField control={form.control} name='skills.word_skill' disabled render={({ field }) => (
                <FormItem className='w-full'>
                  <FormLabel>{scopeT("partnership.form.labels.word_skill")}</FormLabel>
                  <FormControl>
                    <div className='rounded-full py-2 px-2 border flex items-center'>{field.value}</div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}>
              </FormField>
            </div>
            <div>
              <FormField control={form.control} name='skills.excel_skill' disabled render={({ field }) => (
                <FormItem className='w-full'>
                  <FormLabel>{scopeT("partnership.form.labels.excel_skill")}</FormLabel>
                  <FormControl>
                    <div className='rounded-full py-2 px-2 border flex items-center'>{field.value}</div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}>
              </FormField>
            </div>
            <div>
              <FormField control={form.control} name='skills.powerpoint_skill' disabled render={({ field }) => (
                <FormItem className='w-full'>
                  <FormLabel>{scopeT("partnership.form.labels.powerpoint_skill")}</FormLabel>
                  <FormControl>
                    <div className='rounded-full py-2 px-2 border flex items-center'>{field.value}</div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}>
              </FormField>
            </div>
            <div>
              <FormField control={form.control} name='skills.rahkaran_sofware_skill' disabled render={({ field }) => (
                <FormItem className='w-full'>
                  <FormLabel>{scopeT("partnership.form.labels.rahkaran_sofware_skill")}</FormLabel>
                  <FormControl>
                    <div className='rounded-full py-2 px-2 border flex items-center'>{field.value}</div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}>
              </FormField>
            </div>
            <div>
              <FormField control={form.control} name='skills.kasra_software_skill' disabled render={({ field }) => (
                <FormItem className='w-full'>
                  <FormLabel>{scopeT("partnership.form.labels.kasra_software_skill")}</FormLabel>
                  <FormControl>
                    <div className='rounded-full py-2 px-2 border flex items-center'>{field.value}</div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}>
              </FormField>
            </div>
            <div>
              <FormField control={form.control} name='skills.didgah_software_skill' disabled render={({ field }) => (
                <FormItem className='w-full'>
                  <FormLabel>{scopeT("partnership.form.labels.didgah_software_skill")}</FormLabel>
                  <FormControl>
                    <div className='rounded-full py-2 px-2 border flex items-center'>{field.value}</div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}>
              </FormField>
            </div>
            <div>
              <FormField control={form.control} name='skills.his_software_skill' disabled render={({ field }) => (
                <FormItem className='w-full'>
                  <FormLabel>{scopeT("partnership.form.labels.his_software_skill")}</FormLabel>
                  <FormControl>
                    <div className='rounded-full py-2 px-2 border flex items-center'>{field.value}</div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}>
              </FormField>
            </div>
            <div>
              <FormField control={form.control} name='skills.other_computer_skills' disabled render={({ field }) => (
                <FormItem className='w-full'>
                  <FormLabel>{scopeT("partnership.form.labels.other_computer_skills")}</FormLabel>
                  <FormControl>
                    <div className='rounded-full py-2 px-2 border flex items-center'>{field.value}</div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}>
              </FormField>
            </div>
            <div>
              <FormField control={form.control} name='skills.english_skill' disabled render={({ field }) => (
                <FormItem className='w-full'>
                  <FormLabel>{scopeT("partnership.form.labels.english_skill")}</FormLabel>
                  <FormControl>
                    <div className='rounded-full py-2 px-2 border flex items-center'>{field.value}</div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}>
              </FormField>
            </div>
            <div>
              <FormField control={form.control} name='skills.english_skill_description' disabled render={({ field }) => (
                <FormItem className='w-full'>
                  <FormLabel>{scopeT("partnership.form.labels.description")}</FormLabel>
                  <FormControl>
                    <div className='rounded-full py-2 px-2 border flex items-center'>{field.value}</div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}>
              </FormField>
            </div>
            <div>
              <FormField control={form.control} name='skills.english_certificate' disabled render={({ field }) => (
                <FormItem className='w-full'>
                  <FormLabel>{scopeT("partnership.form.labels.english_certificate")}</FormLabel>
                  <FormControl>
                    <div className='rounded-full py-2 px-2 border flex items-center'>{field.value}</div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}>
              </FormField>
            </div>
            <div>
              <FormField control={form.control} name='skills.arabic_skill' disabled render={({ field }) => (
                <FormItem className='w-full'>
                  <FormLabel>{scopeT("partnership.form.labels.arabic_skill")}</FormLabel>
                  <FormControl>
                    <div className='rounded-full py-2 px-2 border flex items-center'>{field.value}</div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}>
              </FormField>
            </div>
            <div>
              <FormField control={form.control} name='skills.arabic_skill_description' disabled render={({ field }) => (
                <FormItem className='w-full'>
                  <FormLabel>{scopeT("partnership.form.labels.description")}</FormLabel>
                  <FormControl>
                    <div className='rounded-full py-2 px-2 border flex items-center'>{field.value}</div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}>
              </FormField>
            </div>
            <div>
              <FormField control={form.control} name='skills.other_language_description' disabled render={({ field }) => (
                <FormItem className='w-full'>
                  <FormLabel>{scopeT("partnership.form.labels.other_language_description")}</FormLabel>
                  <FormControl>
                    <div className='rounded-full py-2 px-2 border flex items-center'>{field.value}</div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}>
              </FormField>
            </div>
            <div>
              <FormField control={form.control} name='skills.dialects_accents_description' disabled render={({ field }) => (
                <FormItem className='w-full'>
                  <FormLabel>{scopeT("partnership.form.labels.dialects_accents_description")}</FormLabel>
                  <FormControl>
                    <div className='rounded-full py-2 px-2 border flex items-center'>{field.value}</div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}>
              </FormField>
            </div>
            <div>
              <FormField control={form.control} name='skills.other_skills' disabled render={({ field }) => (
                <FormItem className='w-full'>
                  <FormLabel>{scopeT("partnership.form.labels.other_skills")}</FormLabel>
                  <FormControl>
                    <div className='rounded-full py-2 px-2 border flex items-center'>{field.value}</div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}>
              </FormField>
            </div>
          </div>






          <div>
            <h4 className='text-bold text-xl' >{scopeT("partnership.form.headers.referer_persons")}</h4>
          </div>
          <div className='p-5'>
            <div className="mt-8 flow-root">
              <div className="-mx-4 -my-2 overflow-x-auto sm:-mx-6 lg:-mx-8">
                <div className="inline-block min-w-full py-2 align-middle sm:px-6 lg:px-8">
                  <div className="overflow-hidden shadow ring-1 ring-black ring-opacity-5 sm:rounded-lg">
                    <table className="min-w-full divide-y divide-gray-300">
                      <thead className="bg-gray-50">
                        <tr>
                          <th scope="col" className="py-3.5 pl-4 pr-3 text-center text-sm font-semibold text-gray-900 sm:pl-6">
                            {scopeT("partnership.form.labels.firstName")}
                          </th>
                          <th scope="col" className="px-3 py-3.5 text-center text-sm font-semibold text-gray-900">
                            {scopeT("partnership.form.labels.lastName")}
                          </th>
                          <th scope="col" className="px-3 py-3.5 text-center text-sm font-semibold text-gray-900">
                            {scopeT("partnership.form.labels.relation")}
                          </th>
                          <th scope="col" className="px-3 py-3.5 text-center text-sm font-semibold text-gray-900">
                            {scopeT("partnership.form.labels.duration_of_acquaintance")}
                          </th>
                          <th scope="col" className="px-3 py-3.5 text-center text-sm font-semibold text-gray-900">
                            {scopeT("partnership.form.labels.type_of_acquaintance")}
                          </th>
                          <th scope="col" className="px-3 py-3.5 text-center text-sm font-semibold text-gray-900">
                            {scopeT("partnership.form.labels.job")}
                          </th>
                          <th scope="col" className="px-3 py-3.5 text-center text-sm font-semibold text-gray-900">
                            {scopeT("partnership.form.labels.workplace_name")}
                          </th>
                          <th scope="col" className="px-3 py-3.5 text-center text-sm font-semibold text-gray-900">
                            {scopeT("partnership.form.labels.tel")}
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-200 bg-white">
                        {data?.referer_persons?.map((ref, i) => (
                          <tr key={`referer_persons-table-list-${i}`} className=''>
                            <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6 text-center">
                              {ref.first_name}
                            </td>
                            <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 text-center">{ref.last_name}</td>
                            <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 text-center">{ref.relation}</td>
                            <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 text-center">{ref.duration_of_acquaintance}</td>
                            <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 text-center">{ref.type_of_acquaintance}</td>
                            <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 text-center">{ref.job}</td>
                            <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 text-center">{ref.workplace_name}</td>
                            <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 text-center">{ref.tel}</td>
                          </tr>
                        ))}
                      </tbody>
                      {/* handle pagination */}
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h4 className='text-bold text-xl' >{scopeT("partnership.form.headers.relations")}</h4>
          </div>
          <div className='grid grid-cols-4 gap-5 p-5'>
            <div>
              <FormField control={form.control} name='relations.relation_one_first_name' disabled render={({ field }) => (
                <FormItem className='w-full'>
                  <FormLabel>{scopeT("partnership.form.labels.relation_one_first_name")}</FormLabel>
                  <FormControl>
                    <div className='rounded-full py-2 px-2 border flex items-center'>{field.value}</div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}>
              </FormField>
            </div>
            <div>
              <FormField control={form.control} name='relations.relation_one_last_name' disabled render={({ field }) => (
                <FormItem className='w-full'>
                  <FormLabel>{scopeT("partnership.form.labels.relation_one_last_name")}</FormLabel>
                  <FormControl>
                    <div className='rounded-full py-2 px-2 border flex items-center'>{field.value}</div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}>
              </FormField>
            </div>
            <div>
              <FormField control={form.control} name='relations.relation_one_type_of_relation' disabled render={({ field }) => (
                <FormItem className='w-full'>
                  <FormLabel>{scopeT("partnership.form.labels.relation_one_type_of_relation")}</FormLabel>
                  <FormControl>
                    <div className='rounded-full py-2 px-2 border flex items-center'>{field.value}</div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}>
              </FormField>
            </div>
            <div>
              <FormField control={form.control} name='relations.relation_one_job' disabled render={({ field }) => (
                <FormItem className='w-full'>
                  <FormLabel>{scopeT("partnership.form.labels.relation_one_job")}</FormLabel>
                  <FormControl>
                    <div className='rounded-full py-2 px-2 border flex items-center'>{field.value}</div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}>
              </FormField>
            </div>
            <div>
              <FormField control={form.control} name='relations.relation_one_workspace_name' disabled render={({ field }) => (
                <FormItem className='w-full'>
                  <FormLabel>{scopeT("partnership.form.labels.relation_one_workspace_name")}</FormLabel>
                  <FormControl>
                    <div className='rounded-full py-2 px-2 border flex items-center'>{field.value}</div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}>
              </FormField>
            </div>
            <div>
              <FormField control={form.control} name='relations.relation_one_phone' disabled render={({ field }) => (
                <FormItem className='w-full'>
                  <FormLabel>{scopeT("partnership.form.labels.relation_one_phone")}</FormLabel>
                  <FormControl>
                    <div className='rounded-full py-2 px-2 border flex items-center'>{field.value}</div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}>
              </FormField>
            </div>
            <div>
              <FormField control={form.control} name='relations.relation_two_first_name' disabled render={({ field }) => (
                <FormItem className='w-full'>
                  <FormLabel>{scopeT("partnership.form.labels.relation_two_first_name")}</FormLabel>
                  <FormControl>
                    <div className='rounded-full py-2 px-2 border flex items-center'>{field.value}</div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}>
              </FormField>
            </div>
            <div>
              <FormField control={form.control} name='relations.relation_two_last_name' disabled render={({ field }) => (
                <FormItem className='w-full'>
                  <FormLabel>{scopeT("partnership.form.labels.relation_two_last_name")}</FormLabel>
                  <FormControl>
                    <div className='rounded-full py-2 px-2 border flex items-center'>{field.value}</div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}>
              </FormField>
            </div>
            <div>
              <FormField control={form.control} name='relations.relation_two_type_of_relation' disabled render={({ field }) => (
                <FormItem className='w-full'>
                  <FormLabel>{scopeT("partnership.form.labels.relation_two_type_of_relation")}</FormLabel>
                  <FormControl>
                    <div className='rounded-full py-2 px-2 border flex items-center'>{field.value}</div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}>
              </FormField>
            </div>
            <div>
              <FormField control={form.control} name='relations.relation_two_job' disabled render={({ field }) => (
                <FormItem className='w-full'>
                  <FormLabel>{scopeT("partnership.form.labels.relation_two_job")}</FormLabel>
                  <FormControl>
                    <div className='rounded-full py-2 px-2 border flex items-center'>{field.value}</div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}>
              </FormField>
            </div>
            <div>
              <FormField control={form.control} name='relations.relation_two_workspace_name' disabled render={({ field }) => (
                <FormItem className='w-full'>
                  <FormLabel>{scopeT("partnership.form.labels.relation_two_workspace_name")}</FormLabel>
                  <FormControl>
                    <div className='rounded-full py-2 px-2 border flex items-center'>{field.value}</div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}>
              </FormField>
            </div>
            <div>
              <FormField control={form.control} name='relations.relation_two_phone' disabled render={({ field }) => (
                <FormItem className='w-full'>
                  <FormLabel>{scopeT("partnership.form.labels.relation_two_phone")}</FormLabel>
                  <FormControl>
                    <div className='rounded-full py-2 px-2 border flex items-center'>{field.value}</div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}>
              </FormField>
            </div>
          </div>
        </form>
      </Form>
    </div >
  )
}
