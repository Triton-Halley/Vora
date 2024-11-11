import React from 'react'
import { AtSymbolIcon, MapPinIcon, PhoneIcon } from '@heroicons/react/24/solid';
import { RiInstagramFill } from "react-icons/ri";
import { FaFax } from "react-icons/fa";
import Link from 'next/link';
import neshanIcon from "@/assets/neshan_platform.png"
import baladIcon from "@/assets/balad-logo-150x150.png"
import googlemapIcon from "@/assets/pngimg.com-google_maps_pin_PNG26.png"
import Image from 'next/image';
export default function ContactUs() {
    return (
        <div>
            <div className='flex w-full justify-center items-center my-5 flex-col'>
                <h1 className='font-bold text-2xl my-10'>مسیریابی</h1>
                <div className='w-8/12 flex justify-around items-center max-sm:flex-col max-sm:gap-3'>
                    <div className=''>
                        <Link href={"https://neshan.org/maps/routing/car/destination/35.485808,51.697224/poi_hash/bb87ecd2c3363a1fb94a244ca87898a3#c35.486-51.698-19z-0p"}><Image src={neshanIcon} width={100} height={100} alt='نشان' /></Link>
                    </div>
                    <div className=''>
                        <Link href={"https://balad.ir/directions/driving?destination=51.6970796%2C35.485798#15/35.48615/51.70137"}><Image src={baladIcon} width={100} height={100} alt='بلد' /></Link>
                    </div>
                    <div className=''>
                        <Link href={"https://www.google.com/maps/dir//%D8%A7%D9%84%D9%87%D9%8A%D9%87+%D9%81%D8%A7%D8%B2+2%D8%8C%D8%B4%D9%87%D8%B1%DA%A9+%D8%A7%D9%85%D8%A7%D9%85+%D8%B1%D8%B6%D8%A7+(%D8%B9)%D8%8C+%D8%A7%D8%B3%D8%AA%D8%A7%D9%86+%D8%AA%D9%87%D8%B1%D8%A7%D9%86%D8%8C%D8%8C+%D8%A8%DB%8C%D9%85%D8%A7%D8%B1%D8%B3%D8%AA%D8%A7%D9%86+%D8%A7%D9%84%D9%85%D9%87%D8%AF%DB%8C+%D9%BE%D8%A7%DA%A9%D8%AF%D8%B4%D8%AA,+Iran%E2%80%AD/@35.485695,51.6954343,17.5z/data=!4m8!4m7!1m0!1m5!1m1!1s0x3f91c121308247e3:0x4a8b4fa12caf9261!2m2!1d51.6970796!2d35.485798?entry=ttu&g_ep=EgoyMDI0MTAwMi4xIKXMDSoASAFQAw%3D%3D"}><Image src={googlemapIcon} width={100} height={100} alt='گوگل' /></Link>
                    </div>
                </div>
            </div>
            <div className='w-full flex justify-center p-5 items-center'>
                <div className='w-8/12 space-y-5 max-md:w-10/12 max-sm:w-full'>
                    <div className='flex items-center gap-3'>
                        <div className='w-11 h-11'>
                            <PhoneIcon className='w-10 h-10 ring-1 rounded-lg shadow-sm  ring-gray-900/10  text-primary p-1 -rotate-90 ' />
                        </div>
                        <div>
                            <p className='text-text font-semibold'>شماره تلفن</p>
                            <p className='text-gray-600 rounded'><Link href={"tel:02122665412"}>02122665412</Link></p>
                        </div>
                    </div>
                    <div className='flex items-center gap-3'>
                        <div className='w-11 h-11'>
                            <FaFax className='w-10 h-10 ring-1 rounded-lg shadow-sm  ring-gray-900/10  text-primary p-1 -rotate-90 ' />
                        </div>
                        <div>
                            <p className='text-text font-semibold'>شماره فکس</p>
                            <p className='text-gray-600 rounded'><Link href={"tel:02122665412"}>02122665412</Link></p>
                        </div>
                    </div>
                    <div className='flex items-center gap-3'>
                        <div className='w-11 h-11'>
                            <MapPinIcon className='w-10 h-10 ring-1 rounded-lg shadow-sm  ring-gray-900/10  text-primary p-1 ' />
                        </div>
                        <div>
                            <p className='text-text font-semibold'>آدرس</p>
                            <p className='text-gray-600 rounded'>شهرستان پاکدشت،فاز ۲ الهیه،خ پست بین شکوفه دوم و شریعتی،درمانگاه
                            </p>
                        </div>
                    </div>
                    <div className='flex items-center gap-3'>
                        <div className='w-11 h-11'>
                            <AtSymbolIcon className='w-10 h-10 ring-1 rounded-lg shadow-sm  ring-gray-900/10  text-primary p-1 ' />
                        </div>
                        <div>
                            <p className='text-text font-semibold'>ایمیل</p>
                            <p className='text-gray-600 rounded'><Link href={"mail:info@almahdi.hospital"}>info@almahdi.hospital</Link>
                            </p>
                        </div>
                    </div>
                    <div className='flex items-center gap-3'>
                        <div className='w-11 h-11'>
                            <RiInstagramFill className='w-10 h-10 ring-1 rounded-lg shadow-sm  ring-gray-900/10  text-primary p-1 ' />
                        </div>
                        <div>
                            <p className='text-text font-semibold'>اینستاگرام</p>
                            <p className='text-gray-600 rounded'><Link href={"https://www.instagram.com/almahdihospital"} >almahdihospital</Link>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
