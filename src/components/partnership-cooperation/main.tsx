import Link from 'next/link'
import React from 'react'

export default function PartnershipAndCooperationMain() {
    return (
        <div className='w-full h-[500px]'>
            <div className='w-full h-full flex justify-center items-center gap-5'>
                <Link className="bg-indigo-600 text-white rounded-lg px-5 py-2 duration-300 transition !cursor-pointer hover:bg-indigo-800" href={"/partnership-cooperation/register"}>ثبت درخواست</Link>
                <Link className='bg-indigo-600 text-white rounded-lg px-5 py-2 duration-300 transition !cursor-pointer hover:bg-indigo-800' href={"/partnership-cooperation/tracking-request"}>پیگیری درخواست</Link>
            </div>
        </div>
    )
}
