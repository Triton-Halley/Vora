import Image from 'next/image';
import React from 'react'

type TInsurance = {
    name: string;
    logo: any;
}

export default function Insurance({ name, logo }: TInsurance) {
    return (
        <div className='w-[120px] h-[120px] text-center'>
            <div className='w-full h-full  bg-white shadow rounded-md flex justify-center items-center-md p-5'>
                <Image src={logo} alt={name} style={{
                    objectFit: "contain"
                }} />
            </div>
            <p className='mt-2'>{name}</p>
        </div>
    )
}
