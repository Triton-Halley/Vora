"use client"
import React from 'react'
import { Deadline, MedialRecord, Calender, TestResult } from "@/assets/svg"
import Link from 'next/link'
export default function QuickActionService() {
    return (
        <div className='w-full flex justify-center'>
            <div className='w-10/12 grid grid-cols-4 items-center justify-items-center max-lg:grid-cols-2 gap-5 max-md:grid-cols-1'>
                <Link href={"#"} className='w-full'>
                    <div className='bg-white w-full shadow p-5 text-indigo-800 rounded-lg flex flex-col items-center justify-center gap-2 transition duration-300 hover:scale-110 '>
                        <MedialRecord className="fill-indigo-800  w-28 h-28 " />
                        <p className='font-semibold text-lg'>پایش سلامت(چکاپ)</p>
                    </div>
                </Link>
                <Link href={"#"} className='w-full'>
                    <div className='bg-white  shadow p-5 text-indigo-800 rounded-lg flex flex-col items-center justify-center gap-2 transition duration-300 hover:scale-110'>
                        <Calender className="!fill-indigo-800  w-28 h-28" />
                        <p className='font-semibold text-lg'>نوبت دهی</p>
                    </div>
                </Link>
                <Link href={"#"} className='w-full'>
                    <div className='bg-white shadow p-5 text-indigo-800 rounded-lg flex flex-col items-center justify-center gap-2 transition duration-300 hover:scale-110'>
                        <Deadline className="fill-indigo-800  w-28 h-28 " />
                        <p className='font-semibold text-lg'>برنامه کلینیک‌های تخصصی</p>
                    </div>
                </Link>
                <Link href={"#"} className='w-full'>
                    <div className='bg-white shadow p-5 text-indigo-800 rounded-lg flex flex-col items-center justify-center gap-2 transition duration-300 hover:scale-110'>
                        <TestResult className="fill-indigo-800  w-28 h-28" />
                        <p className='font-semibold text-lg'>جواب دهی انلاین</p>
                    </div>
                </Link>
            </div>
        </div>
    )
}
