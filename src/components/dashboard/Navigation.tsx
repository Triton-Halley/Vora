"use client";
import React from 'react';

import CottageOutlinedIcon from '@mui/icons-material/CottageOutlined';
import RssFeedRoundedIcon from '@mui/icons-material/RssFeedRounded';
import GroupRoundedIcon from '@mui/icons-material/GroupRounded';
import WebAssetRoundedIcon from '@mui/icons-material/WebAssetRounded';
import SettingsRoundedIcon from '@mui/icons-material/SettingsRounded';
import Link from "next/link";

const Navigation = () => {
    return (
        <nav>
            <ul>
                <li><Link href={"/dashboard"}><span><CottageOutlinedIcon/></span><span>داشبورد</span></Link></li>
                <li><Link href={"/"}><span><RssFeedRoundedIcon/></span><span>پست ها</span></Link></li>
                <li><Link href={"/"}><span><GroupRoundedIcon/></span><span>کاربران</span></Link></li>
                <li><Link href={"/"}><span><WebAssetRoundedIcon/></span>فایل ها<span></span></Link></li>
                <li><Link href={"/"}><span><SettingsRoundedIcon/></span><span>تنظیمات</span></Link></li>
            </ul>
        </nav>
    );
};

export default Navigation;