import React from 'react'
import { z } from 'zod'

export interface IPersonalInformationProps {
    onSubmit: (data: TFormPersonalInformation) => void
}
// maritalStatus
const form_schema = z.object({
    maritalStatus: z.enum(["مجرد", "متاهل", "متارکه", "فوت همسر"]),
    militaryServiceStatus: z.enum(["کارت پایان خدمت", "در حال خدمت", "معافیت تحصیلی", "معافیت دائم", "انجام نشده"]),
    fatherEducation: z.enum(["زیر دیپلم", "دیپلم", "دانشجو", "کاردانی", "کارشناسی", "کارشناسی ارشد", "دکتر"]),
    fatherJob: z.string(),
    motherEducation: z.enum(["زیر دیپلم", "دیپلم", "دانشجو", "کاردانی", "کارشناسی", "کارشناسی ارشد", "دکتر"]),
    motherJob: z.string(),
    residenceStatus: z.enum(["منزل شخصی", "منزل والدین", "منزل استیجاری", "سایر"]),
    cityOfResidence: z.enum(["تهران", "البرز", "سایر شهرستان های استان تهران", "خارج از تهران"]),
    addressOfResidence: z.string(),
    homeTel: z.string(),
    durationAtCurrentResidence: z.coerce.number(),
    
})
export type TFormPersonalInformation = z.infer<typeof form_schema>
export default function PersonalInformation() {
    return (
        <div></div>
    )
}
