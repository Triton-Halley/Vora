import React from 'react';
import Link from "next/link";
import Image from "next/image";
import semilogopng from "../../assets/semilogopng.png"
import { Button, TextField } from "@mui/material";

export default function Footer() {
    return (
        <div className={"w-full flex justify-center flex-col items-center"}>

            <div className={"rounded-lg flex justify-center items-center h-[300px] -mb-[8%] w-2/3 z-10"}>
                <iframe src="https://balad.ir/embed?p=2Jg8TUqtHB0aVB" title="مشاهده «بیمارستان المهدی پاکدشت» روی نقشه بلد" width={"100%"} height={"100%"} className="rounded-lg" aria-hidden="false"></iframe>
            </div>

            <footer className={"w-full h-[300px] bg-secondary p-5 flex justify-center items-end"}>
                <div className={"flex flex-col items-center justify-center gap-5"}>
                    <div><Image src={semilogopng} alt={"logo"} style={{
                        width: "100px"
                    }} /></div>
                    <div>
                        <ul className={"flex gap-5 "}>
                            <li><Link href={"#"}>خدمات ها</Link></li>
                            <li><Link href={"#"}>بلاگ</Link></li>
                            <li><Link href={"#"}>موقعیت مکانی</Link></li>
                            <li><Link href={"#"}>درباره ما</Link></li>
                            <li><Link href={"#"}>تماس با ما</Link></li>
                        </ul>
                    </div>
                </div>
            </footer>
        </div>
    );
}
