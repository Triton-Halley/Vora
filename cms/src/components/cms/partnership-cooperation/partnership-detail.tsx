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
    start_availability_date: z.string().optional(),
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

    }),
    militaryServiceStatus: z.enum(["کارت پایان خدمت", "در حال خدمت", "معافیت تحصیلی", "معافیت دائم", "انجام نشده"]),
    fatherEducation: z.enum(["زیر دیپلم", "دیپلم", "دانشجو", "کاردانی", "کارشناسی", "کارشناسی ارشد", "دکتر"]),
    fatherJob: z.string(),
    motherEducation: z.enum(["زیر دیپلم", "دیپلم", "دانشجو", "کاردانی", "کارشناسی", "کارشناسی ارشد", "دکتر"]),
    motherJob: z.string(),
    residenceStatus: z.enum(["منزل شخصی", "منزل والدین", "منزل استیجاری", "سایر"]),
    cityOfResidence: z.enum(["تهران", "البرز", "سایر شهرستان های استان تهران", "خارج از تهران"]),
    addressOfResidence: z.string(),
    homeTel: z.coerce.number(),
    durationAtCurrentResidence: z.string(),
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
  const defaultValues: TFormPartnershipDetail = useMemo(() => ({}), [props.data])
  const form = useForm<TFormPartnershipDetail>({
    resolver: zodResolver(form_schema),
    defaultValues
  });

  return (
    <div>
      <Form {...form} >
        <form>
          <div>
            <FormField control={form.control} name='type' disabled render={({ field }) => (
              <FormItem className='w-full'>
                <FormLabel>{scopeT("partnership.form.labels.type")}</FormLabel>
                <FormControl>
                  <Input placeholder={scopeT("partnership.form.labels.type")} {...field} className='rounded-full py-5 px-2 bg-white' />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}>
            </FormField>
          </div>
          <div>
            <h4>{scopeT("partnership.form.headers.Identity")}</h4>
          </div>
          <div>
            <FormField control={form.control} name='identity.firstName' disabled render={({ field }) => (
              <FormItem className='w-full'>
                <FormLabel>{scopeT("partnership.form.labels.firstName")}</FormLabel>
                <FormControl>
                  <Input placeholder={scopeT("partnership.form.labels.firstName")} {...field} className='rounded-full py-5 px-2 bg-white' />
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
                  <Input placeholder={scopeT("partnership.form.labels.lastName")} {...field} className='rounded-full py-5 px-2 bg-white' />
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
                  <Input placeholder={scopeT("partnership.form.labels.fatherName")} {...field} className='rounded-full py-5 px-2 bg-white' />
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
                  <Input placeholder={scopeT("partnership.form.labels.nationalId")} {...field} className='rounded-full py-5 px-2 bg-white' />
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
                  <Input placeholder={scopeT("partnership.form.labels.birthdayDate")} {...field} value={field.value ? new Date(field.value).getFullYear() : ""} className='rounded-full py-5 px-2 bg-white' />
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
                  <Input placeholder={scopeT("partnership.form.labels.birthLocation")} {...field} className='rounded-full py-5 px-2 bg-white' />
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
                  <Input placeholder={scopeT("partnership.form.labels.gender")} {...field} className='rounded-full py-5 px-2 bg-white' />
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
                  <Input placeholder={scopeT("partnership.form.labels.religion")} {...field} className='rounded-full py-5 px-2 bg-white' />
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
                  <Input placeholder={scopeT("partnership.form.labels.nationality")} {...field} className='rounded-full py-5 px-2 bg-white' />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}>
            </FormField>
          </div>
          <div>
            <FormField control={form.control} name='identity.avatar' disabled render={({ field }) => (
              <FormItem className='w-full'>
                <FormLabel>{scopeT("partnership.form.labels.type")}</FormLabel>
                <FormControl>
                  <Input placeholder={scopeT("partnership.form.labels.type")} {...field} className='rounded-full py-5 px-2 bg-white' />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}>
            </FormField>
          </div>
          <div>
            <FormField control={form.control} name='type' disabled render={({ field }) => (
              <FormItem className='w-full'>
                <FormLabel>{scopeT("partnership.form.labels.type")}</FormLabel>
                <FormControl>
                  <Input placeholder={scopeT("partnership.form.labels.type")} {...field} className='rounded-full py-5 px-2 bg-white' />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}>
            </FormField>
          </div>
          <div>
            <FormField control={form.control} name='type' disabled render={({ field }) => (
              <FormItem className='w-full'>
                <FormLabel>{scopeT("partnership.form.labels.type")}</FormLabel>
                <FormControl>
                  <Input placeholder={scopeT("partnership.form.labels.type")} {...field} className='rounded-full py-5 px-2 bg-white' />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}>
            </FormField>
          </div>
          <div>
            <FormField control={form.control} name='type' disabled render={({ field }) => (
              <FormItem className='w-full'>
                <FormLabel>{scopeT("partnership.form.labels.type")}</FormLabel>
                <FormControl>
                  <Input placeholder={scopeT("partnership.form.labels.type")} {...field} className='rounded-full py-5 px-2 bg-white' />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}>
            </FormField>
          </div>
          <div>
            <FormField control={form.control} name='type' disabled render={({ field }) => (
              <FormItem className='w-full'>
                <FormLabel>{scopeT("partnership.form.labels.type")}</FormLabel>
                <FormControl>
                  <Input placeholder={scopeT("partnership.form.labels.type")} {...field} className='rounded-full py-5 px-2 bg-white' />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}>
            </FormField>
          </div>
          <div>
            <FormField control={form.control} name='type' disabled render={({ field }) => (
              <FormItem className='w-full'>
                <FormLabel>{scopeT("partnership.form.labels.type")}</FormLabel>
                <FormControl>
                  <Input placeholder={scopeT("partnership.form.labels.type")} {...field} className='rounded-full py-5 px-2 bg-white' />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}>
            </FormField>
          </div>
          <div>
            <FormField control={form.control} name='type' disabled render={({ field }) => (
              <FormItem className='w-full'>
                <FormLabel>{scopeT("partnership.form.labels.type")}</FormLabel>
                <FormControl>
                  <Input placeholder={scopeT("partnership.form.labels.type")} {...field} className='rounded-full py-5 px-2 bg-white' />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}>
            </FormField>
          </div>
          <div>
            <FormField control={form.control} name='type' disabled render={({ field }) => (
              <FormItem className='w-full'>
                <FormLabel>{scopeT("partnership.form.labels.type")}</FormLabel>
                <FormControl>
                  <Input placeholder={scopeT("partnership.form.labels.type")} {...field} className='rounded-full py-5 px-2 bg-white' />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}>
            </FormField>
          </div>
          <div>
            <FormField control={form.control} name='type' disabled render={({ field }) => (
              <FormItem className='w-full'>
                <FormLabel>{scopeT("partnership.form.labels.type")}</FormLabel>
                <FormControl>
                  <Input placeholder={scopeT("partnership.form.labels.type")} {...field} className='rounded-full py-5 px-2 bg-white' />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}>
            </FormField>
          </div>
          <div>
            <FormField control={form.control} name='type' disabled render={({ field }) => (
              <FormItem className='w-full'>
                <FormLabel>{scopeT("partnership.form.labels.type")}</FormLabel>
                <FormControl>
                  <Input placeholder={scopeT("partnership.form.labels.type")} {...field} className='rounded-full py-5 px-2 bg-white' />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}>
            </FormField>
          </div>
          <div>
            <FormField control={form.control} name='type' disabled render={({ field }) => (
              <FormItem className='w-full'>
                <FormLabel>{scopeT("partnership.form.labels.type")}</FormLabel>
                <FormControl>
                  <Input placeholder={scopeT("partnership.form.labels.type")} {...field} className='rounded-full py-5 px-2 bg-white' />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}>
            </FormField>
          </div>
          <div>
            <FormField control={form.control} name='type' disabled render={({ field }) => (
              <FormItem className='w-full'>
                <FormLabel>{scopeT("partnership.form.labels.type")}</FormLabel>
                <FormControl>
                  <Input placeholder={scopeT("partnership.form.labels.type")} {...field} className='rounded-full py-5 px-2 bg-white' />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}>
            </FormField>
          </div>
          <div>
            <FormField control={form.control} name='type' disabled render={({ field }) => (
              <FormItem className='w-full'>
                <FormLabel>{scopeT("partnership.form.labels.type")}</FormLabel>
                <FormControl>
                  <Input placeholder={scopeT("partnership.form.labels.type")} {...field} className='rounded-full py-5 px-2 bg-white' />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}>
            </FormField>
          </div>
          <div>
            <FormField control={form.control} name='type' disabled render={({ field }) => (
              <FormItem className='w-full'>
                <FormLabel>{scopeT("partnership.form.labels.type")}</FormLabel>
                <FormControl>
                  <Input placeholder={scopeT("partnership.form.labels.type")} {...field} className='rounded-full py-5 px-2 bg-white' />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}>
            </FormField>
          </div>
          <div>
            <FormField control={form.control} name='type' disabled render={({ field }) => (
              <FormItem className='w-full'>
                <FormLabel>{scopeT("partnership.form.labels.type")}</FormLabel>
                <FormControl>
                  <Input placeholder={scopeT("partnership.form.labels.type")} {...field} className='rounded-full py-5 px-2 bg-white' />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}>
            </FormField>
          </div>
          <div>
            <FormField control={form.control} name='type' disabled render={({ field }) => (
              <FormItem className='w-full'>
                <FormLabel>{scopeT("partnership.form.labels.type")}</FormLabel>
                <FormControl>
                  <Input placeholder={scopeT("partnership.form.labels.type")} {...field} className='rounded-full py-5 px-2 bg-white' />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}>
            </FormField>
          </div>
          <div>
            <FormField control={form.control} name='type' disabled render={({ field }) => (
              <FormItem className='w-full'>
                <FormLabel>{scopeT("partnership.form.labels.type")}</FormLabel>
                <FormControl>
                  <Input placeholder={scopeT("partnership.form.labels.type")} {...field} className='rounded-full py-5 px-2 bg-white' />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}>
            </FormField>
          </div>
          <div>
            <FormField control={form.control} name='type' disabled render={({ field }) => (
              <FormItem className='w-full'>
                <FormLabel>{scopeT("partnership.form.labels.type")}</FormLabel>
                <FormControl>
                  <Input placeholder={scopeT("partnership.form.labels.type")} {...field} className='rounded-full py-5 px-2 bg-white' />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}>
            </FormField>
          </div>
          <div>
            <FormField control={form.control} name='type' disabled render={({ field }) => (
              <FormItem className='w-full'>
                <FormLabel>{scopeT("partnership.form.labels.type")}</FormLabel>
                <FormControl>
                  <Input placeholder={scopeT("partnership.form.labels.type")} {...field} className='rounded-full py-5 px-2 bg-white' />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}>
            </FormField>
          </div>
          <div>
            <FormField control={form.control} name='type' disabled render={({ field }) => (
              <FormItem className='w-full'>
                <FormLabel>{scopeT("partnership.form.labels.type")}</FormLabel>
                <FormControl>
                  <Input placeholder={scopeT("partnership.form.labels.type")} {...field} className='rounded-full py-5 px-2 bg-white' />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}>
            </FormField>
          </div>
          <div>
            <FormField control={form.control} name='type' disabled render={({ field }) => (
              <FormItem className='w-full'>
                <FormLabel>{scopeT("partnership.form.labels.type")}</FormLabel>
                <FormControl>
                  <Input placeholder={scopeT("partnership.form.labels.type")} {...field} className='rounded-full py-5 px-2 bg-white' />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}>
            </FormField>
          </div>
          <div>
            <FormField control={form.control} name='type' disabled render={({ field }) => (
              <FormItem className='w-full'>
                <FormLabel>{scopeT("partnership.form.labels.type")}</FormLabel>
                <FormControl>
                  <Input placeholder={scopeT("partnership.form.labels.type")} {...field} className='rounded-full py-5 px-2 bg-white' />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}>
            </FormField>
          </div>
          <div>
            <FormField control={form.control} name='type' disabled render={({ field }) => (
              <FormItem className='w-full'>
                <FormLabel>{scopeT("partnership.form.labels.type")}</FormLabel>
                <FormControl>
                  <Input placeholder={scopeT("partnership.form.labels.type")} {...field} className='rounded-full py-5 px-2 bg-white' />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}>
            </FormField>
          </div>
          <div>
            <FormField control={form.control} name='type' disabled render={({ field }) => (
              <FormItem className='w-full'>
                <FormLabel>{scopeT("partnership.form.labels.type")}</FormLabel>
                <FormControl>
                  <Input placeholder={scopeT("partnership.form.labels.type")} {...field} className='rounded-full py-5 px-2 bg-white' />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}>
            </FormField>
          </div>
          <div>
            <FormField control={form.control} name='type' disabled render={({ field }) => (
              <FormItem className='w-full'>
                <FormLabel>{scopeT("partnership.form.labels.type")}</FormLabel>
                <FormControl>
                  <Input placeholder={scopeT("partnership.form.labels.type")} {...field} className='rounded-full py-5 px-2 bg-white' />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}>
            </FormField>
          </div>
          <div>
            <FormField control={form.control} name='type' disabled render={({ field }) => (
              <FormItem className='w-full'>
                <FormLabel>{scopeT("partnership.form.labels.type")}</FormLabel>
                <FormControl>
                  <Input placeholder={scopeT("partnership.form.labels.type")} {...field} className='rounded-full py-5 px-2 bg-white' />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}>
            </FormField>
          </div>
          <div>
            <FormField control={form.control} name='type' disabled render={({ field }) => (
              <FormItem className='w-full'>
                <FormLabel>{scopeT("partnership.form.labels.type")}</FormLabel>
                <FormControl>
                  <Input placeholder={scopeT("partnership.form.labels.type")} {...field} className='rounded-full py-5 px-2 bg-white' />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}>
            </FormField>
          </div>
          <div>
            <FormField control={form.control} name='type' disabled render={({ field }) => (
              <FormItem className='w-full'>
                <FormLabel>{scopeT("partnership.form.labels.type")}</FormLabel>
                <FormControl>
                  <Input placeholder={scopeT("partnership.form.labels.type")} {...field} className='rounded-full py-5 px-2 bg-white' />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}>
            </FormField>
          </div>
          <div>
            <FormField control={form.control} name='type' disabled render={({ field }) => (
              <FormItem className='w-full'>
                <FormLabel>{scopeT("partnership.form.labels.type")}</FormLabel>
                <FormControl>
                  <Input placeholder={scopeT("partnership.form.labels.type")} {...field} className='rounded-full py-5 px-2 bg-white' />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}>
            </FormField>
          </div>
          <div>
            <FormField control={form.control} name='type' disabled render={({ field }) => (
              <FormItem className='w-full'>
                <FormLabel>{scopeT("partnership.form.labels.type")}</FormLabel>
                <FormControl>
                  <Input placeholder={scopeT("partnership.form.labels.type")} {...field} className='rounded-full py-5 px-2 bg-white' />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}>
            </FormField>
          </div>
          <div>
            <FormField control={form.control} name='type' disabled render={({ field }) => (
              <FormItem className='w-full'>
                <FormLabel>{scopeT("partnership.form.labels.type")}</FormLabel>
                <FormControl>
                  <Input placeholder={scopeT("partnership.form.labels.type")} {...field} className='rounded-full py-5 px-2 bg-white' />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}>
            </FormField>
          </div>
          <div>
            <FormField control={form.control} name='type' disabled render={({ field }) => (
              <FormItem className='w-full'>
                <FormLabel>{scopeT("partnership.form.labels.type")}</FormLabel>
                <FormControl>
                  <Input placeholder={scopeT("partnership.form.labels.type")} {...field} className='rounded-full py-5 px-2 bg-white' />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}>
            </FormField>
          </div>
          <div>
            <FormField control={form.control} name='type' disabled render={({ field }) => (
              <FormItem className='w-full'>
                <FormLabel>{scopeT("partnership.form.labels.type")}</FormLabel>
                <FormControl>
                  <Input placeholder={scopeT("partnership.form.labels.type")} {...field} className='rounded-full py-5 px-2 bg-white' />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}>
            </FormField>
          </div>
          <div>
            <FormField control={form.control} name='type' disabled render={({ field }) => (
              <FormItem className='w-full'>
                <FormLabel>{scopeT("partnership.form.labels.type")}</FormLabel>
                <FormControl>
                  <Input placeholder={scopeT("partnership.form.labels.type")} {...field} className='rounded-full py-5 px-2 bg-white' />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}>
            </FormField>
          </div>
          <div>
            <FormField control={form.control} name='type' disabled render={({ field }) => (
              <FormItem className='w-full'>
                <FormLabel>{scopeT("partnership.form.labels.type")}</FormLabel>
                <FormControl>
                  <Input placeholder={scopeT("partnership.form.labels.type")} {...field} className='rounded-full py-5 px-2 bg-white' />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}>
            </FormField>
          </div>
          <div>
            <FormField control={form.control} name='type' disabled render={({ field }) => (
              <FormItem className='w-full'>
                <FormLabel>{scopeT("partnership.form.labels.type")}</FormLabel>
                <FormControl>
                  <Input placeholder={scopeT("partnership.form.labels.type")} {...field} className='rounded-full py-5 px-2 bg-white' />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}>
            </FormField>
          </div>
          <div>
            <FormField control={form.control} name='type' disabled render={({ field }) => (
              <FormItem className='w-full'>
                <FormLabel>{scopeT("partnership.form.labels.type")}</FormLabel>
                <FormControl>
                  <Input placeholder={scopeT("partnership.form.labels.type")} {...field} className='rounded-full py-5 px-2 bg-white' />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}>
            </FormField>
          </div>
          <div>
            <FormField control={form.control} name='type' disabled render={({ field }) => (
              <FormItem className='w-full'>
                <FormLabel>{scopeT("partnership.form.labels.type")}</FormLabel>
                <FormControl>
                  <Input placeholder={scopeT("partnership.form.labels.type")} {...field} className='rounded-full py-5 px-2 bg-white' />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}>
            </FormField>
          </div>
          <div>
            <FormField control={form.control} name='type' disabled render={({ field }) => (
              <FormItem className='w-full'>
                <FormLabel>{scopeT("partnership.form.labels.type")}</FormLabel>
                <FormControl>
                  <Input placeholder={scopeT("partnership.form.labels.type")} {...field} className='rounded-full py-5 px-2 bg-white' />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}>
            </FormField>
          </div>
          <div>
            <FormField control={form.control} name='type' disabled render={({ field }) => (
              <FormItem className='w-full'>
                <FormLabel>{scopeT("partnership.form.labels.type")}</FormLabel>
                <FormControl>
                  <Input placeholder={scopeT("partnership.form.labels.type")} {...field} className='rounded-full py-5 px-2 bg-white' />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}>
            </FormField>
          </div>
          <div>
            <FormField control={form.control} name='type' disabled render={({ field }) => (
              <FormItem className='w-full'>
                <FormLabel>{scopeT("partnership.form.labels.type")}</FormLabel>
                <FormControl>
                  <Input placeholder={scopeT("partnership.form.labels.type")} {...field} className='rounded-full py-5 px-2 bg-white' />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}>
            </FormField>
          </div>
          <div>
            <FormField control={form.control} name='type' disabled render={({ field }) => (
              <FormItem className='w-full'>
                <FormLabel>{scopeT("partnership.form.labels.type")}</FormLabel>
                <FormControl>
                  <Input placeholder={scopeT("partnership.form.labels.type")} {...field} className='rounded-full py-5 px-2 bg-white' />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}>
            </FormField>
          </div>
          <div>
            <FormField control={form.control} name='type' disabled render={({ field }) => (
              <FormItem className='w-full'>
                <FormLabel>{scopeT("partnership.form.labels.type")}</FormLabel>
                <FormControl>
                  <Input placeholder={scopeT("partnership.form.labels.type")} {...field} className='rounded-full py-5 px-2 bg-white' />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}>
            </FormField>
          </div>
          <div>
            <FormField control={form.control} name='type' disabled render={({ field }) => (
              <FormItem className='w-full'>
                <FormLabel>{scopeT("partnership.form.labels.type")}</FormLabel>
                <FormControl>
                  <Input placeholder={scopeT("partnership.form.labels.type")} {...field} className='rounded-full py-5 px-2 bg-white' />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}>
            </FormField>
          </div>
          <div>
            <FormField control={form.control} name='type' disabled render={({ field }) => (
              <FormItem className='w-full'>
                <FormLabel>{scopeT("partnership.form.labels.type")}</FormLabel>
                <FormControl>
                  <Input placeholder={scopeT("partnership.form.labels.type")} {...field} className='rounded-full py-5 px-2 bg-white' />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}>
            </FormField>
          </div>
          <div>
            <FormField control={form.control} name='type' disabled render={({ field }) => (
              <FormItem className='w-full'>
                <FormLabel>{scopeT("partnership.form.labels.type")}</FormLabel>
                <FormControl>
                  <Input placeholder={scopeT("partnership.form.labels.type")} {...field} className='rounded-full py-5 px-2 bg-white' />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}>
            </FormField>
          </div>
          <div>
            <FormField control={form.control} name='type' disabled render={({ field }) => (
              <FormItem className='w-full'>
                <FormLabel>{scopeT("partnership.form.labels.type")}</FormLabel>
                <FormControl>
                  <Input placeholder={scopeT("partnership.form.labels.type")} {...field} className='rounded-full py-5 px-2 bg-white' />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}>
            </FormField>
          </div>
          <div>
            <FormField control={form.control} name='type' disabled render={({ field }) => (
              <FormItem className='w-full'>
                <FormLabel>{scopeT("partnership.form.labels.type")}</FormLabel>
                <FormControl>
                  <Input placeholder={scopeT("partnership.form.labels.type")} {...field} className='rounded-full py-5 px-2 bg-white' />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}>
            </FormField>
          </div>
          <div>
            <FormField control={form.control} name='type' disabled render={({ field }) => (
              <FormItem className='w-full'>
                <FormLabel>{scopeT("partnership.form.labels.type")}</FormLabel>
                <FormControl>
                  <Input placeholder={scopeT("partnership.form.labels.type")} {...field} className='rounded-full py-5 px-2 bg-white' />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}>
            </FormField>
          </div>
          <div>
            <FormField control={form.control} name='type' disabled render={({ field }) => (
              <FormItem className='w-full'>
                <FormLabel>{scopeT("partnership.form.labels.type")}</FormLabel>
                <FormControl>
                  <Input placeholder={scopeT("partnership.form.labels.type")} {...field} className='rounded-full py-5 px-2 bg-white' />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}>
            </FormField>
          </div>
          <div>
            <FormField control={form.control} name='type' disabled render={({ field }) => (
              <FormItem className='w-full'>
                <FormLabel>{scopeT("partnership.form.labels.type")}</FormLabel>
                <FormControl>
                  <Input placeholder={scopeT("partnership.form.labels.type")} {...field} className='rounded-full py-5 px-2 bg-white' />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}>
            </FormField>
          </div>
          <div>
            <FormField control={form.control} name='type' disabled render={({ field }) => (
              <FormItem className='w-full'>
                <FormLabel>{scopeT("partnership.form.labels.type")}</FormLabel>
                <FormControl>
                  <Input placeholder={scopeT("partnership.form.labels.type")} {...field} className='rounded-full py-5 px-2 bg-white' />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}>
            </FormField>
          </div>
          <div>
            <FormField control={form.control} name='type' disabled render={({ field }) => (
              <FormItem className='w-full'>
                <FormLabel>{scopeT("partnership.form.labels.type")}</FormLabel>
                <FormControl>
                  <Input placeholder={scopeT("partnership.form.labels.type")} {...field} className='rounded-full py-5 px-2 bg-white' />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}>
            </FormField>
          </div>
        </form>
      </Form>
    </div>
  )
}
