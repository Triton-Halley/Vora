"use client";
import React, { useState } from 'react';
import Link from "next/link";

import { useScopedI18n } from '@/lib/i18n/client';
import { AiOutlineHome } from "react-icons/ai";
import { MdOutlineArticle, MdOutlineCategory, MdOutlineWebAsset, MdOutlineSettings } from "react-icons/md";
import { IoPlanetSharp } from "react-icons/io5";
import { dashboardLogoSize, dashboardPagesURL } from '@/config/application';
import { FiUsers } from "react-icons/fi";
import { LuSettings2 } from "react-icons/lu";
import { IoIosArrowDown } from "react-icons/io";
import { FaRegComments } from "react-icons/fa6";
import { FaQuestion } from "react-icons/fa6";
import { MdOutlineContactPhone } from "react-icons/md";
import { IoDocumentTextOutline } from "react-icons/io5";

const Navigation = () => {
    const [showGeneralDropDown, setShowGeneralDropDown] = useState(false)
    const scopedT = useScopedI18n("dashboard")
    return (
        <div className=' w-full'>
            <div className='flex items-center justify-between'>
                <div className='flex text-white items-center gap-4 font-bold px-3 py-1'>
                    {/* Dashboard LOGO */}
                    <IoPlanetSharp size={dashboardLogoSize} />
                    <h1>{scopedT("name")}</h1>
                </div>
            </div>
            <nav className='text-gray-200 font-medium text-sm my-10'>
                <ul className='flex flex-col gap-5'>
                    <li><Link href={dashboardPagesURL.home} className='flex items-center gap-3 hover:bg-[rgba(255,255,255,0.09)] px-5 py-2 rounded-lg'><span><AiOutlineHome size={24} /></span><span className='text-base'>{scopedT("navigation.dashboard")}</span></Link></li>
                    <li><Link href={dashboardPagesURL.articles} className='flex items-center gap-3 hover:bg-[rgba(255,255,255,0.09)] px-5 py-2 rounded-lg'><span><MdOutlineArticle size={24} /></span><span className='text-base'>{scopedT("navigation.article")}</span></Link></li>
                    <li><Link href={dashboardPagesURL.users} className='flex items-center gap-3 hover:bg-[rgba(255,255,255,0.09)] px-5 py-2 rounded-lg'><span><FiUsers size={24} /></span><span className='text-base'>{scopedT("navigation.users")}</span></Link></li>
                    <li><Link href={dashboardPagesURL.categories} className='flex items-center gap-3 hover:bg-[rgba(255,255,255,0.09)] px-5 py-2 rounded-lg'><span><MdOutlineCategory size={24} /></span><span className='text-base'>{scopedT("navigation.categories")}</span></Link></li>
                    <li><Link href={dashboardPagesURL.comments} className='flex items-center gap-3 hover:bg-[rgba(255,255,255,0.09)] px-5 py-2 rounded-lg'><span><FaRegComments size={24} /></span><span className='text-base'>{scopedT("navigation.comments")}</span></Link></li>
                    <li><Link href={dashboardPagesURL.assets} className='flex items-center gap-3 hover:bg-[rgba(255,255,255,0.09)] px-5 py-2 rounded-lg'><span><MdOutlineWebAsset size={24} /></span><span className='text-base'>{scopedT("navigation.assets")}</span></Link></li>
                    <li><Link href={dashboardPagesURL.settings} className='flex items-center gap-3 hover:bg-[rgba(255,255,255,0.09)] px-5 py-2 rounded-lg'><span><MdOutlineSettings size={24} /></span><span className='text-base'>{scopedT("navigation.settings")}</span></Link></li>
                    <li onClick={() => setShowGeneralDropDown((prev) => !prev)}>
                        <span className='flex items-center gap-3 hover:bg-[rgba(255,255,255,0.09)] px-5 py-2 rounded-lg justify-between'>
                            <span className='flex items-center gap-2'>
                                <LuSettings2 size={24} />
                                <span className='text-base'>{scopedT("navigation.general")}</span>
                            </span>
                            <span>
                                <IoIosArrowDown className={`${showGeneralDropDown ? "rotate-180" : "rotate-0"} transition-all duration-200`} />
                            </span>
                        </span>
                        {showGeneralDropDown && (
                            <div className='pl-12 '>
                                <Link href={dashboardPagesURL.faq} className='flex items-center gap-3 hover:bg-[rgba(255,255,255,0.09)] px-1 py-2 rounded-lg'><span><FaQuestion size={24} /></span><span className='text-base'>{scopedT("navigation.faq")}</span></Link>
                                <Link href={dashboardPagesURL.contactUs} className='flex items-center gap-3 hover:bg-[rgba(255,255,255,0.09)] px-1 py-2 rounded-lg'><span><MdOutlineContactPhone size={24} /></span><span className='text-base'>{scopedT("navigation.contactus")}</span></Link>
                                <Link href={dashboardPagesURL.partnership} className='flex items-center gap-3 hover:bg-[rgba(255,255,255,0.09)] px-1 py-2 rounded-lg'><span><IoDocumentTextOutline size={24} /></span><span className='text-base'>{scopedT("navigation.partnership")}</span></Link>
                            </div>
                        )}
                    </li>
                </ul>
            </nav>
        </div>

    );
};

export default Navigation;