import Image, { StaticImageData } from 'next/image'
import React, { ReactNode } from 'react'

export interface IDetailBoxProps {
    icon: any;
    title: string;
    description: string;
    year: string
}


export default function DetailBox(props: IDetailBoxProps) {
    return (
        <div className='flex items-center gap-10 w-full z-20 bg-transparent'>
            <div className='text-primary text-xl font-semibold  w-10 text-left'>{props.year}</div>
            <div className='rounded-full flex items-center justify-center border-primary border-4 p-4 bg-white'>{props.icon}</div>
            <div>
                <div>
                    <h4 className='text-white bg-primary/90 px-2 py-1 w-fit  rounded'>{props.title}</h4>
                </div>
                <div>
                    <p className='text-gray-500'>{props.description}</p>
                </div>
            </div>
        </div>
    )
}
