import React from 'react';
import Link from "next/link";
import Image from "next/image";
import semilogopng from "../../assets/semilogopng.png"
import { MapPinIcon, PhoneIcon } from '@heroicons/react/24/solid';

export default function Footer() {
    return (
        <div className={"w-full flex justify-center flex-col items-center"}>

            {/* <div className={"rounded-lg flex justify-center items-center h-[300px] -mb-[8%] w-2/3 z-10"}>
                <iframe src="https://balad.ir/embed?p=2Jg8TUqtHB0aVB" title="مشاهده «بیمارستان المهدی پاکدشت» روی نقشه بلد" width={"100%"} height={"100%"} className="rounded-lg" aria-hidden="false"></iframe>
            </div> */}

            <footer className={"w-full bg-secondary py-2 flex justify-center items-end"}>
                <div className={"w-full flex flex-col items-center justify-center gap-5"}>
                    <div><Image src={semilogopng} alt={"logo"} style={{
                        width: "100px"
                    }} /></div>
                    <div className='w-10/12 text-lg'>
                        <div className='w-full flex gap-[20%] items-center justify-center'>
                            <div className='flex gap-3 items-center w-fit'>
                                <PhoneIcon className='w-6 h-6 -rotate-90' />
                                <p>021-35060</p>
                            </div>
                            <div className='flex gap-3 items-center w-fit'>
                                <MapPinIcon className='w-6 h-6 ' />
                                <p>
                                    شهرستان پاکدشت،فاز ۲ الهیه، بین پست . خاتم النبیا، پلاک 1</p>
                            </div>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
}
