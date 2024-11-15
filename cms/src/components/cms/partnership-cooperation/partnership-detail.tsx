"use client"
import { useScopedI18n } from '@/lib/i18n/client';
import { TPCR } from '@/services/api/pcr-api'
import React from 'react'
import Link from 'next/link';
import { IoCloudDownloadOutline } from "react-icons/io5";
import { Checkbox } from '@/components/ui/checkbox';
import GeneratePdf from './generate-pdf';
import Image from 'next/image';
import { dashboardPagesURL } from '@/config/application';

export interface IPartnershipDetailProps {
  data: TPCR
}

export default function PartnershipDetail(props: IPartnershipDetailProps) {
  const scopeT = useScopedI18n("dashboard");
  const data = props.data.application;
  return (
    <div>
      <div className='flex items-center justify-between'>
        <GeneratePdf data={props.data} />
        <Link href={dashboardPagesURL.partnership} className='bg-slate-900 text-white h-9 px-4 py-2 rounded-md'>{scopeT("partnership.header.back")}</Link>
      </div>

      <div className='p-5' id='application-detail'>
        <h1 className='font-bold text-2xl'>{scopeT("partnership.header.application_detail")}</h1>
        <div className='my-5'>
          <label className="pb-1">{scopeT("partnership.form.labels.type")}</label>
          <div className='rounded-full py-2 px-2 border flex items-center'>{data.type}</div>
        </div>

        <div>
          <h4 className='text-bold text-xl'>{scopeT("partnership.form.headers.Identity")}</h4>
        </div>
        {/* Identity Data */}
        <div className='p-5'>
          <div className='pb-3'>
            <Image src={data.avatar.url} alt='Avatar' width={200} height={200} className='rounded-md' />
          </div>
          <div className='grid grid-cols-4 gap-5'>
            <div>
              <label className="pb-1">{scopeT("partnership.form.labels.firstName")}</label>
              <div className='rounded-full py-2 px-2 border flex items-center'>{data.firstName}</div>
            </div>
            <div>
              <label className="pb-1">{scopeT("partnership.form.labels.lastName")}</label>
              <div className='rounded-full py-2 px-2 border flex items-center'>{data.lastName}</div>
            </div>
            <div>
              <label className="pb-1">{scopeT("partnership.form.labels.fatherName")}</label>
              <div className='rounded-full py-2 px-2 border flex items-center'>{data.fatherName}</div>
            </div>
            <div>
              <label className="pb-1">{scopeT("partnership.form.labels.nationalId")}</label>
              <div className='rounded-full py-2 px-2 border flex items-center'>{data.nationalId}</div>
            </div>
            <div>
              <label className="pb-1">{scopeT("partnership.form.labels.birthdayDate")}</label>
              <div className='rounded-full py-2 px-2 border flex items-center'>{data.birthdayDate ? new Date(data.birthdayDate).toLocaleDateString() : ""}</div>
            </div>
            <div>
              <label className="pb-1">{scopeT("partnership.form.labels.birthLocation")}</label>
              <div className='rounded-full py-2 px-2 border flex items-center'>{data.birthLocation}</div>
            </div>
            <div>
              <label className="pb-1">{scopeT("partnership.form.labels.gender")}</label>
              <div className='rounded-full py-2 px-2 border flex items-center'>{data.gender}</div>
            </div>
            <div>
              <label className="pb-1">{scopeT("partnership.form.labels.religion")}</label>
              <div className='rounded-full py-2 px-2 border flex items-center'>{data.religion}</div>
            </div>
            <div>
              <label className="pb-1">{scopeT("partnership.form.labels.nationality")}</label>
              <div className='rounded-full py-2 px-2 border flex items-center'>{data.nationality}</div>
            </div>
          </div>
        </div>

        {/* personal_information */}
        {data.type === "همکاری" && <>

          <div>
            <h4 className='text-bold text-xl' >{scopeT("partnership.form.headers.personal_information")}</h4>
          </div>

          <div className='grid grid-cols-4 gap-5 p-5'>
            <div>
              <label className="pb-1">{scopeT("partnership.form.labels.marital_status")}</label>
              <div className='rounded-full py-2 px-2 border flex items-center'>{data.personal_information.marital.status}</div>
            </div>

            <div>
              <label className="pb-1">{scopeT("partnership.form.labels.partner_name")}</label>
              <div className='rounded-full py-2 px-2 border flex items-center'>{data.personal_information.marital.partner_name}</div>
            </div>
            <div>
              <label className="pb-1">{scopeT("partnership.form.labels.partner_education")}</label>
              <div className='rounded-full py-2 px-2 border flex items-center'>{data.personal_information.marital.partner_education}</div>
            </div>
            <div>
              <label className="pb-1">{scopeT("partnership.form.labels.partner_job")}</label>
              <div className='rounded-full py-2 px-2 border flex items-center'>{data.personal_information.marital.partner_job}</div>
            </div>
            <div>
              <label className="pb-1">{scopeT("partnership.form.labels.partner_workspace")}</label>
              <div className='rounded-full py-2 px-2 border flex items-center'>{data.personal_information.marital.partner_workspace}</div>
            </div>
            <div>
              <label className="pb-1">{scopeT("partnership.form.labels.num_of_children")}</label>
              <div className='rounded-full py-2 px-2 border flex items-center'>{data.personal_information.marital.num_of_children}</div>
            </div>
            <div>
              <label className="pb-1">{scopeT("partnership.form.labels.militaryServiceStatus")}</label>
              <div className='rounded-full py-2 px-2 border flex items-center'>{data.personal_information.militaryServiceStatus}</div>
            </div>
            <div>
              <label className="pb-1">{scopeT("partnership.form.labels.fatherEducation")}</label>
              <div className='rounded-full py-2 px-2 border flex items-center'>{data.personal_information.fatherEducation}</div>
            </div>
            <div>
              <label className="pb-1">{scopeT("partnership.form.labels.fatherJob")}</label>
              <div className='rounded-full py-2 px-2 border flex items-center'>{data.personal_information.fatherJob}</div>
            </div>

            <div>
              <label className="pb-1">{scopeT("partnership.form.labels.motherEducation")}</label>
              <div className='rounded-full py-2 px-2 border flex items-center'>{data.personal_information.motherEducation}</div>
            </div>
            <div>
              <label className="pb-1">{scopeT("partnership.form.labels.motherJob")}</label>
              <div className='rounded-full py-2 px-2 border flex items-center'>{data.personal_information.motherJob}</div>
            </div>
            <div>
              <label className="pb-1">{scopeT("partnership.form.labels.residenceStatus")}</label>
              <div className='rounded-full py-2 px-2 border flex items-center'>{data.personal_information.residenceStatus}</div>
            </div>
            <div>
              <label className="pb-1">{scopeT("partnership.form.labels.cityOfResidence")}</label>
              <div className='rounded-full py-2 px-2 border flex items-center'>{data.personal_information.cityOfResidence}</div>
            </div>
            <div>
              <label className="pb-1">{scopeT("partnership.form.labels.addressOfResidence")}</label>
              <div className='rounded-full py-2 px-2 border flex items-center'>{data.personal_information.addressOfResidence}</div>
            </div>
            <div>
              <label className="pb-1">{scopeT("partnership.form.labels.homeTel")}</label>
              <div className='rounded-full py-2 px-2 border flex items-center'>{data.personal_information.homeTel}</div>
            </div>
            <div>
              <label className="pb-1">{scopeT("partnership.form.labels.durationAtCurrentResidence")}</label>
              <div className='rounded-full py-2 px-2 border flex items-center'>{data.personal_information.durationAtCurrentResidence}</div>
            </div>
          </div>

        </>}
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

        {/* appearance_profile */}
        {data.type === "همکاری" && <>

          <div>
            <h4 className='text-bold text-xl' >{scopeT("partnership.form.headers.appearance_profile")}</h4>
          </div>
          <div className='grid grid-cols-4 gap-5 p-5'>
            <div>
              <label className="pb-1">{scopeT("partnership.form.labels.blood_type")}</label>
              <div className='rounded-full py-2 px-2 border flex items-center'>{data.appearance_profile.blood_type}</div>
            </div>
            <div>
              <label className="pb-1">{scopeT("partnership.form.labels.height")}</label>
              <div className='rounded-full py-2 px-2 border flex items-center'>{data.appearance_profile.height}</div>
            </div>
            <div>
              <label className="pb-1">{scopeT("partnership.form.labels.weight")}</label>
              <div className='rounded-full py-2 px-2 border flex items-center'>{data.appearance_profile.weight}</div>
            </div>
            <div>
              <label className="pb-1">{scopeT("partnership.form.labels.physical_status")}</label>
              <div className='rounded-full py-2 px-2 border flex items-center'>{data.appearance_profile.physical_status}</div>
            </div>
            <div>
              <label className="pb-1">{scopeT("partnership.form.labels.special_disease")}</label>
              <div className='rounded-full py-2 px-2 border flex items-center'>{data.appearance_profile.special_disease}</div>
            </div>
            <div>
              <label className="pb-1">{scopeT("partnership.form.labels.surgical_history")}</label>
              <div className='rounded-full py-2 px-2 border flex items-center'>{data.appearance_profile.surgical_history}</div>
            </div>
            <div>
              <label className="pb-1">{scopeT("partnership.form.labels.medications")}</label>
              <div className='rounded-full py-2 px-2 border flex items-center'>{data.appearance_profile.medications}</div>
            </div>
          </div>
        </>}

        {/* courses */}
        {data.type === "همکاری" && <>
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
                      <tbody className="divide-y divide-gray-200 bg-white">
                        {data.courses.map((course, i) => (
                          <tr key={`courses-table-list-${i}`} className=''>
                            <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6 text-center">
                              {course.course_title}
                            </td>
                            <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 text-center">{course.organization_name}</td>
                            <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 text-center">{course.year_of_course}</td>
                            <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 text-center">{course.description}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </>}

        {/* job_information */}
        <div>
          <h4 className='text-bold text-xl' >{scopeT("partnership.form.headers.job_information")}</h4>
        </div>
        <div className='grid grid-cols-4 gap-5 p-5'>
          <div>
            <label className="pb-1">{scopeT("partnership.form.labels.start_availability_date")}</label>
            <div className='rounded-full py-2 px-2 border flex items-center'>{data.job_information.start_availability_date}</div>
          </div>
          <div className='self-end'>
            <div className='flex items-center gap-2'>
              <label className="pb-1">{scopeT("partnership.form.labels.current_hospital_staff")}</label>
              <Checkbox checked={data.job_information.current_hospital_staff} disabled />
            </div>
          </div>
          <div className='self-end'>
            <div className='flex items-center gap-2'>
              <label className="pb-1">{scopeT("partnership.form.labels.previous_hospital_experience")}</label>
              <Checkbox disabled checked={data.job_information.previous_hospital_experience} />
            </div>
          </div>
          <div className='self-end'>
            <div className='flex items-center gap-2'>
              <label className="pb-1">{scopeT("partnership.form.labels.currently_employed")}</label>
              <Checkbox disabled checked={data.job_information.currently_employed} />
            </div>
          </div>
          <div className='self-end'>
            <div className='flex items-center gap-2'>
              <label className="pb-1">{scopeT("partnership.form.labels.willing_to_work_at_two_places")}</label>
              <Checkbox disabled checked={data.job_information.willing_to_work_at_two_places} />
            </div>
          </div>
          <div className='self-end'>
            <div className='flex items-center gap-2'>
              <label className="pb-1">{scopeT("partnership.form.labels.retired_or_bought_out")}</label>
              <Checkbox disabled checked={data.job_information.retired_or_bought_out} />
            </div>
          </div>
          <div className='self-end'>
            <div className='flex items-center gap-2'>
              <label className="pb-1">{scopeT("partnership.form.labels.military_person")}</label>
              <Checkbox disabled checked={data.job_information.military_person} />
            </div>
          </div>
          <div className='self-end'>
            <label className="pb-1">{scopeT("partnership.form.labels.type_insurance")}</label>
            <div className='rounded-full py-2 px-2 border flex items-center'>{data.job_information.type_insurance}</div>
          </div>
          <div className='self-end'>
            <label className="pb-1">{scopeT("partnership.form.labels.total_year_of_insurance")}</label>
            <div className='rounded-full py-2 px-2 border flex items-center'>{data.job_information.total_year_of_insurance}</div>
          </div>
          <div className='self-end'>
            <div className='flex items-center gap-2'>
              <label className="pb-1">{scopeT("partnership.form.labels.has_insurance_history")}</label>
              <Checkbox disabled checked={data.job_information.has_insurance_history} />
            </div>
          </div>
        </div>


        {/* job_record */}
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
                      {data?.job_record?.map((job, i) => (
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

        {/* request_position */}

        {data.type === "همکاری" && <>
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
        </>}

        {/* requested_stock */}
        {data.type === "همکاری" && <>
          <div>
            <h4 className='text-bold text-xl' >{scopeT("partnership.form.headers.requested_stock")}</h4>
          </div>
          <div className='grid grid-cols-2 gap-5 p-5'>
            <div>
              <label className="pb-1">{scopeT("partnership.form.labels.stock_type")}</label>
              <div className='rounded-full py-2 px-2 border flex items-center'>{data.requested_stock.stock_type}</div>
            </div>
            <div>
              <label className="pb-1">{scopeT("partnership.form.labels.stock_value")}</label>
              <div className='rounded-full py-2 px-2 border flex items-center'>{data.requested_stock.stock_value}</div>
            </div>
          </div>
        </>}

        {/* skills */}
        {data.type === "همکاری" && <>
          <div>
            <h4 className='text-bold text-xl' >{scopeT("partnership.form.headers.skills")}</h4>
          </div>
          <div className='grid grid-cols-4 gap-5 p-5'>
            <div>
              <label className="pb-1">{scopeT("partnership.form.labels.computer_skill")}</label>
              <div className='rounded-full py-2 px-2 border flex items-center'>{data.skills.computer_skill}</div>
            </div>

            <div>
              <label className="pb-1">{scopeT("partnership.form.labels.word_skill")}</label>
              <div className='rounded-full py-2 px-2 border flex items-center'>{data.skills.word_skill}</div>
            </div>

            <div>
              <label className="pb-1">{scopeT("partnership.form.labels.excel_skill")}</label>
              <div className='rounded-full py-2 px-2 border flex items-center'>{data.skills.excel_skill}</div>
            </div>

            <div>
              <label className="pb-1">{scopeT("partnership.form.labels.powerpoint_skill")}</label>
              <div className='rounded-full py-2 px-2 border flex items-center'>{data.skills.powerpoint_skill}</div>
            </div>

            <div>
              <label className="pb-1">{scopeT("partnership.form.labels.rahkaran_sofware_skill")}</label>
              <div className='rounded-full py-2 px-2 border flex items-center'>{data.skills.rahkaran_sofware_skill}</div>
            </div>
            <div>
              <label className="pb-1">{scopeT("partnership.form.labels.kasra_software_skill")}</label>
              <div className='rounded-full py-2 px-2 border flex items-center'>{data.skills.kasra_software_skill}</div>
            </div>
            <div>
              <label className="pb-1">{scopeT("partnership.form.labels.didgah_software_skill")}</label>
              <div className='rounded-full py-2 px-2 border flex items-center'>{data.skills.didgah_software_skill}</div>
            </div>
            <div>
              <label className="pb-1">{scopeT("partnership.form.labels.his_software_skill")}</label>
              <div className='rounded-full py-2 px-2 border flex items-center'>{data.skills.his_software_skill}</div>
            </div>
            <div>
              <label className="pb-1">{scopeT("partnership.form.labels.other_computer_skills")}</label>
              <div className='rounded-full py-2 px-2 border flex items-center'>{data.skills.other_computer_skills}</div>
            </div>
            <div>
              <label className="pb-1">{scopeT("partnership.form.labels.english_skill")}</label>
              <div className='rounded-full py-2 px-2 border flex items-center'>{data.skills.english_skill}</div>
            </div>
            <div>
              <label className="pb-1">{scopeT("partnership.form.labels.description")}</label>
              <div className='rounded-full py-2 px-2 border flex items-center'>{data.skills.english_skill_description}</div>
            </div>
            <div>
              <label className="pb-1">{scopeT("partnership.form.labels.english_certificate")}</label>
              <div className='rounded-full py-2 px-2 border flex items-center'>{data.skills.english_certificate}</div>
            </div>
            <div>
              <label className="pb-1">{scopeT("partnership.form.labels.arabic_skill")}</label>
              <div className='rounded-full py-2 px-2 border flex items-center'>{data.skills.arabic_skill}</div>
            </div>
            <div>
              <label className="pb-1">{scopeT("partnership.form.labels.description")}</label>
              <div className='rounded-full py-2 px-2 border flex items-center'>{data.skills.arabic_skill_description}</div>
            </div>
            <div>
              <label className="pb-1">{scopeT("partnership.form.labels.other_language_description")}</label>
              <div className='rounded-full py-2 px-2 border flex items-center'>{data.skills.other_language_description}</div>
            </div>
            <div>
              <label className="pb-1">{scopeT("partnership.form.labels.dialects_accents_description")}</label>
              <div className='rounded-full py-2 px-2 border flex items-center'>{data.skills.dialects_accents_description}</div>
            </div>
            <div>
              <label className="pb-1">{scopeT("partnership.form.labels.other_skills")}</label>
              <div className='rounded-full py-2 px-2 border flex items-center'>{data.skills.other_skills}</div>
            </div>
          </div>

        </>}

        {/* referer_persons */}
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

        {/* relations- */}
        {data.type === "همکاری" && <>
          <div>
            <h4 className='text-bold text-xl' >{scopeT("partnership.form.headers.relations")}</h4>
          </div>
          <div className='grid grid-cols-4 gap-5 p-5'>
            <div>
              <label className="pb-1">{scopeT("partnership.form.labels.relation_one_first_name")}</label>
              <div className='rounded-full py-2 px-2 border flex items-center'>{data.relations?.relation_one_first_name}</div>
            </div>
            <div>
              <label className="pb-1">{scopeT("partnership.form.labels.relation_one_last_name")}</label>
              <div className='rounded-full py-2 px-2 border flex items-center'>{data.relations?.relation_one_last_name}</div>
            </div>
            <div>
              <label className="pb-1">{scopeT("partnership.form.labels.relation_one_type_of_relation")}</label>
              <div className='rounded-full py-2 px-2 border flex items-center'>{data.relations?.relation_one_type_of_relation}</div>
            </div>
            <div>
              <label className="pb-1">{scopeT("partnership.form.labels.relation_one_job")}</label>
              <div className='rounded-full py-2 px-2 border flex items-center'>{data.relations?.relation_one_job}</div>
            </div>
            <div>
              <label className="pb-1">{scopeT("partnership.form.labels.relation_one_workspace_name")}</label>
              <div className='rounded-full py-2 px-2 border flex items-center'>{data.relations?.relation_one_workspace_name}</div>
            </div>
            <div>
              <label className="pb-1">{scopeT("partnership.form.labels.relation_one_phone")}</label>
              <div className='rounded-full py-2 px-2 border flex items-center'>{data.relations?.relation_one_phone}</div>
            </div>
            <div>
              <label className="pb-1">{scopeT("partnership.form.labels.relation_two_first_name")}</label>
              <div className='rounded-full py-2 px-2 border flex items-center'>{data.relations?.relation_two_first_name}</div>
            </div>
            <div>
              <label className="pb-1">{scopeT("partnership.form.labels.relation_two_last_name")}</label>
              <div className='rounded-full py-2 px-2 border flex items-center'>{data.relations?.relation_two_last_name}</div>
            </div>
            <div>
              <label className="pb-1">{scopeT("partnership.form.labels.relation_two_type_of_relation")}</label>
              <div className='rounded-full py-2 px-2 border flex items-center'>{data.relations?.relation_two_type_of_relation}</div>
            </div>
            <div>
              <label className="pb-1">{scopeT("partnership.form.labels.relation_two_job")}</label>
              <div className='rounded-full py-2 px-2 border flex items-center'>{data.relations?.relation_two_job}</div>
            </div>
            <div>
              <label className="pb-1">{scopeT("partnership.form.labels.relation_two_workspace_name")}</label>
              <div className='rounded-full py-2 px-2 border flex items-center'>{data.relations?.relation_two_workspace_name}</div>
            </div>
            <div>
              <label className="pb-1">{scopeT("partnership.form.labels.relation_two_phone")}</label>
              <div className='rounded-full py-2 px-2 border flex items-center'>{data.relations?.relation_two_phone}</div>
            </div>
          </div>
        </>}
      </div>


    </div >
  )
}
