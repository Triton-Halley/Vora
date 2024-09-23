"use client"
import React from 'react'
import { Deadline, MedialRecord, Calender, TestResult } from "@/assets/svg"
import Link from 'next/link'
export default function QuickActionService() {
    return (
        <div className='flex items-center justify-center gap-5'>
            <Link href={"#"}>
                <div className='bg-white max-w-md w-screen shadow p-5 text-indigo-800 rounded-lg flex flex-col items-center justify-center gap-2 transition duration-300 hover:scale-110 '>
                    <MedialRecord className="fill-indigo-800  w-28 h-28 transition duration-300 hover:fill-indigo-950" />
                    <p className='font-semibold text-lg'>پایش سلامت(چکاپ)</p>
                </div>
            </Link>
            <Link href={"#"}>
                <div className='bg-white max-w-md w-screen shadow p-5 text-indigo-800 rounded-lg flex flex-col items-center justify-center gap-2 transition duration-300 hover:scale-110'>
                    <Calender className="!fill-indigo-800  w-28 h-28" />
                    <p className='font-semibold text-lg'>نوبت دهی</p>
                </div>
            </Link>
            <Link href={"#"}>
                <div className='bg-white max-w-md w-screen shadow p-5 text-indigo-800 rounded-lg flex flex-col items-center justify-center gap-2 transition duration-300 hover:scale-110'>
                    <Deadline className="fill-indigo-800  w-28 h-28 " />
                    <p className='font-semibold text-lg'>برنامه کلینیک‌های تخصصی</p>
                </div>
            </Link>
            <Link href={"#"}>
                <div className='bg-white  max-w-md w-screen shadow p-5 text-indigo-800 rounded-lg flex flex-col items-center justify-center gap-2 transition duration-300 hover:scale-110'>
                    <TestResult className="fill-indigo-800  w-28 h-28" />
                    <p className='font-semibold text-lg'>جواب دهی انلاین</p>
                </div>
            </Link>
        </div>
    )
}
