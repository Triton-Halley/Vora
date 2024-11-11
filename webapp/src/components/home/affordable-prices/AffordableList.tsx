import React from 'react';
import Link from "next/link";
import { ArrowLeftIcon } from '@heroicons/react/24/solid';

function AffordableList({ title, description, id }: { title: string; description: string; id: number }) {
    return (
        <div className={"w-full flex flex-col items-start gap-5"}>
            <div className={"w-full flex justify-between max-sm:flex-col max-sm:items-center max-sm:gap-2"}>
                <div><strong className={"text-xl"}>{title}</strong></div>
                <div className={"text-primary font-bold flex"}>
                    <Link href={`#/${id}`} className='flex items-center gap-2 font-semibold'>بیشتر
                        بدانید <ArrowLeftIcon className='w-5 h-5' /></Link></div>
            </div>
            <div>
                <p className={"text-gray-500"}>{description}</p>
            </div>
        </div>
    );
}

export default AffordableList;