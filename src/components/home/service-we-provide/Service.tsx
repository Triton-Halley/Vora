import React from 'react';
import Image from "next/image";

export default function Service({title, img, description}: { title: string; img: string; description: string }) {
    return (
        <div>
            <div className={"bg-[#3DC7F5] w-[70px] h-[70px] flex justify-center items-center  rounded-full"}><Image src={img} alt={title} width={50}height={50}/></div>
            <strong className={"text-xl"}>{title}</strong>
            <div className={"text-gray-500"}>{description}</div>
        </div>
    );
}

