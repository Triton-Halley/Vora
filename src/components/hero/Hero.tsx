import Image, { StaticImageData } from 'next/image'
import React, { ReactNode } from 'react'


export interface IHeroProps {
    image: string | StaticImageData
    title: string;
    description: string;
    children?: ReactNode
}
export default function Hero({ image, description, title, children }: IHeroProps) {
    return (
        <div className='relative w-full h-[50vh] max-h-min z-0'>
            <div className='absolute top-0 w-full h-full right-0 z-10 brightness-50'>
                <Image src={image} alt={"hero image"} fill className='object-cover' />
            </div>
            <div className='w-full h-5/6 flex gap-5 text-center justify-center z-50 absolute top-0 right-0 text-white flex-col items-center'>
                <h1 className='font-bold text-3xl'>{title}</h1>
                <p className='w-full max-w-2xl text-lg'>{description}</p>
                {children}
            </div>
        </div>
    )
}
