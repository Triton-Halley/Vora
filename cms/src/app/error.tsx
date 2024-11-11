"use client"

export default function error(p: any) {
  return (
    <div className='flex items-center justify-center w-full gap-[30%]'>
      <div>
        {JSON.stringify(p)}
      </div>
    </div>
  )
}
