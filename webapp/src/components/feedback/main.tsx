import Link from 'next/link'
import React from 'react'

export default function FeedbackMain() {
  return (
    <div className='w-full h-[500px]'>
      <div className='w-full h-full flex justify-center items-center gap-5'>
        <Link className="bg-indigo-600 text-white text-xl rounded-lg px-5 py-3 duration-300 transition !cursor-pointer hover:bg-indigo-800" href={"/feedback/register"}>ثبت پیشنهاد و انتقاد</Link>
        {/* <Link className='bg-indigo-600 text-white rounded-lg px-5 py-2 duration-300 transition !cursor-pointer hover:bg-indigo-800' href={"/feedback/tracking-request"}>پیگیری پیشنهاد و انتقاد</Link> */}
      </div>
    </div>
  )
}
