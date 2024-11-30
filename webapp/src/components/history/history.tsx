import { BanknotesIcon, BriefcaseIcon, BuildingLibraryIcon, LightBulbIcon, PresentationChartLineIcon, UserGroupIcon } from '@heroicons/react/24/solid'
import React from 'react'
import DetailBox from './detail-box'


export const data = [
    {
        year: "1380",
        icon: <BanknotesIcon className='w-8 h-8 text-primary' />,
        title: "لورم ایپسوم متن ساختگی با تولید سادگی",
        description: "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است"
    },
    {
        year: "1385",
        icon: <BuildingLibraryIcon className='w-8 h-8 text-primary' />,
        title: "لورم ایپسوم متن ساختگی با تولید سادگی",
        description: "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است"
    },
    {
        year: "1390",
        icon: <BriefcaseIcon className='w-8 h-8 text-primary' />,
        title: "لورم ایپسوم متن ساختگی با تولید سادگی",
        description: "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است"
    },
    {
        year: "1395",
        icon: <LightBulbIcon className='w-8 h-8 text-primary' />,
        title: "لورم ایپسوم متن ساختگی با تولید سادگی",
        description: "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است"
    },
    {
        year: "1400",
        icon: <PresentationChartLineIcon className='w-8 h-8 text-primary' />,
        title: "لورم ایپسوم متن ساختگی با تولید سادگی",
        description: "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است"
    },
    {
        year: "1401",
        icon: <UserGroupIcon className='w-8 h-8 text-primary' />,
        title: "لورم ایپسوم متن ساختگی با تولید سادگی",
        description: "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است"
    },
]


export default function HospitalHistory() {
    return (
        <div className='relative'>
            <div className='absolute w-[1px] h-full bg-black right-28 -translate-x-1 -z-10'></div>
            <div className='w-full h-full overflow-hidden flex flex-col gap-3  py-10 bg-transparent'>
                {data.map((item, index) => {

                    return <DetailBox {...item} key={`detail-box-key-${index}${item.year}`} />
                })}
            </div>
        </div>
    )
}


