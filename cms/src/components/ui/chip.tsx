import React, { ReactNode } from 'react'

export default function Chip({ children }: { children: ReactNode }) {
    return (
        <div className='px-2 py-1 rounded-full bg-gray-400 text-black text-center'>{children}</div>
    )
}
