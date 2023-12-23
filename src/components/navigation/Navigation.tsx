import React from 'react';
import Image from "next/image";
import semilogopng from "@/assets/semilogopng.png";
import Link from "next/link";

export default function Navigation() {
    return (
        <div>
            <nav className={"flex justify-around p-3 items-center gap-x-[40%]"}>
                <div><Image src={semilogopng} alt={"logo"} width={50}/></div>
                <ul className={"flex gap-5 text-white"}>
                    <li><Link href={"#"}>خدمات ها</Link></li>
                    <li><Link href={"#"}>بلاگ</Link></li>
                    <li><Link href={"#"}>موقعیت مکانی</Link></li>
                    <li><Link href={"#"}>درباره ما</Link></li>
                    <li><Link href={"#"}>تماس با ما</Link></li>
                </ul>
            </nav>
        </div>
    );
}