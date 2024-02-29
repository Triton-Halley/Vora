"use client";
import React from 'react';

import CottageOutlinedIcon from '@mui/icons-material/CottageOutlined';
import RssFeedRoundedIcon from '@mui/icons-material/RssFeedRounded';
import PeopleOutlineOutlinedIcon from '@mui/icons-material/PeopleOutlineOutlined';
import WebAssetRoundedIcon from '@mui/icons-material/WebAssetRounded';
import SettingsOutlinedIcon from '@mui/icons-material/SettingsOutlined';
import DnsOutlinedIcon from '@mui/icons-material/DnsOutlined';
import MenuRoundedIcon from '@mui/icons-material/MenuRounded';
import CategoryOutlinedIcon from '@mui/icons-material/CategoryOutlined';

import Link from "next/link";
import Image from 'next/image';
import logo from "@/assets/logopng.png"
import { IconButton } from '@mui/material';
const Navigation = () => {
    return (
        <div className='bg-[#15161b] min-h-screen w-2/12 p-5 max-h-full'>
            <div className='flex items-center justify-between'>
                <div className='flex text-white items-center gap-4 font-bold'>
                    <Image src={logo} alt='al-mahdi-logo' style={{
                        width: "50px",

                    }} />
                    <h1>المهدی</h1>
                </div>
                <div>
                    <IconButton>
                        <MenuRoundedIcon sx={{ color: "white" }} />
                    </IconButton>
                </div>
            </div>
            <nav className='text-gray-200 font-medium text-sm flex flex-col items-center my-10'>
                <ul className='flex flex-col gap-5'>
                    <li><Link href={"/dashboard"} className='flex items-center gap-3 hover:bg-[rgba(255,255,255,0.09)] px-5 py-1 rounded-lg'><span><CottageOutlinedIcon /></span><span>داشبورد</span></Link></li>
                    <li><Link href={"/dashboard/blogs"} className='flex items-center gap-3 hover:bg-[rgba(255,255,255,0.09)] px-5 py-1 rounded-lg'><span><RssFeedRoundedIcon /></span><span>پست ها</span></Link></li>
                    <li><Link href={"/dashboard/users"} className='flex items-center gap-3 hover:bg-[rgba(255,255,255,0.09)] px-5 py-1 rounded-lg'><span><PeopleOutlineOutlinedIcon /></span><span>کاربران</span></Link></li>
                    <li><Link href={"/dashboard/users"} className='flex items-center gap-3 hover:bg-[rgba(255,255,255,0.09)] px-5 py-1 rounded-lg'><span><CategoryOutlinedIcon /></span><span>دسته ها</span></Link></li>
                    <li><Link href={"/dashboard/assets"} className='flex items-center gap-3 hover:bg-[rgba(255,255,255,0.09)] px-5 py-1 rounded-lg'><span><WebAssetRoundedIcon /></span>فایل ها<span></span></Link></li>
                    <li><Link href={"/dashboard/setting"} className='flex items-center gap-3 hover:bg-[rgba(255,255,255,0.09)] px-5 py-1 rounded-lg'><span><SettingsOutlinedIcon /></span><span>تنظیمات</span></Link></li>
                    <li><Link href={"/dashboard/his"} className='flex items-center gap-3 hover:bg-[rgba(255,255,255,0.09)] px-5 py-1 rounded-lg'><span><DnsOutlinedIcon /></span><span>HIS</span></Link></li>
                </ul>
            </nav>
        </div>

    );
};

export default Navigation;