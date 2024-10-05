"use client"
import React from 'react';
import AffordableList from "@/components/home/affordable-prices/AffordableList";
import Image from 'next/image';
import image1 from "@/assets/building.jpg"
import image2 from "@/assets/departmentCover.jpg"
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, A11y } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
const a = [
    {
        title: "لورم ایپسوم متن ساختگی با تولید",
        description: "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است",
        id: 0,
    },
    {
        title: "لورم ایپسوم متن ساختگی با تولید",
        description: "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است",
        id: 1,
    },
    {
        title: "لورم ایپسوم متن ساختگی با تولید",
        description: "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است",
        id: 2,
    },
]
export default function AffordablePrices() {
    return (
        <div className={"w-full h-max my-10 flex justify-center items-center"}>
            <div className={"w-10/12"}>
                <div className={"w-full lg:flex justify-between lg:h-[150px] max-lg:block max-lg:space-y-3 max-lg:mb-10 max-lg:text-center"}>
                    <div className={"max-lg:w-full lg:w-1/2"}>
                        <div className={"max-lg:W-full lg:w-2/3"}>
                            <strong className={"text-4xl"}>گزارش پیشرفت پروژه</strong>
                        </div>
                    </div>
                    <div className={"max-lg:w-full lg:w-1/2"}>
                        <p className={"text-gray-500 text-xl"}>لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ
                            و با
                            استفاده از طراحان گرافیک است
                            چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است و برای شرایط فعلی
                            تکنولوژی
                            مورد نیاز</p>
                    </div>
                </div>
                <div className={"w-full flex items-center max-lg:block max-lg:space-y-10"}>
                    <div className={"max-lg:w-full w-1/2 max-lg:justify-center max-lg:flex max-lg:items-center"}>
                        <div
                            className={"w-8/12 h-[400px] rounded-2xl bg-white shadow-2xl overflow-hidden max-lg:w-full"}>
                            <Swiper
                                spaceBetween={20}
                                className='w-full h-full'
                                modules={[Navigation, Pagination, A11y]}
                                navigation
                                pagination={{ clickable: true }}
                            >


                                <SwiperSlide>
                                    <Image src={image1} alt='image' width={400} height={400} className='w-full h-full object-cover' />
                                </SwiperSlide>
                                <SwiperSlide>
                                    <Image src={image2} alt='image1' width={400} height={400} className='w-full h-full object-cover ' />
                                </SwiperSlide>

                            </Swiper>
                        </div>
                    </div>
                    <div className={"w-1/2 flex flex-col items-start gap-5 max-lg:w-full"}>
                        {a.map(item => {
                            return <AffordableList key={item.title} title={item.title} description={item.description} id={item.id} />
                        })}
                    </div>
                </div>
            </div>
        </div>
    );
}
