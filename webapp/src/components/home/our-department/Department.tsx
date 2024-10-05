"use client"
import React from 'react';
import Link from "next/link";
import Image, { StaticImageData } from "next/image";

export interface IDepartmentProps {
    title: string;
    img: string | StaticImageData;
    isActive: boolean,
    open: (title: string) => void
    isMobile: boolean;
}

export default function Department({ title, img, isActive, open, isMobile }: IDepartmentProps) {
    const boxHight = !isMobile ? isActive ? "w-[275px] " : "w-[75px]" : ""
    return (
        <div className={`${boxHight} rounded-2xl h-[250px] relative cursor-pointer duration-300 transition-all mr-3 overflow-hidden`}
            onClick={() => open(title)}
        >
            <div className='absolute w-full h-full'>
                <Image src={img} alt={title} fill className='object-cover blur-sm brightness-90' />
            </div>
            <div className={`absolute top-1/3 text-white right-[10%] ${!isMobile ? isActive ? "opacity-100" : "opacity-0" : ""} transition-all duration-100`}>
                <p>{title}</p>
            </div>
            <div className={`absolute bottom-4 left-[10%] Button ${!isMobile ? isActive ? "opacity-300" : "opacity-0" : ""} transition-all duration-100`}>
                <Link href={"#"} className={` rounded  p-1 text-white  bg-[#5c54a0]`}>بیشتر بدانید</Link>
            </div>
        </div>

    );
}
