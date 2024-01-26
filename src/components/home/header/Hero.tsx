import React from 'react';
import Image from "next/image";
import heroImage from "../../../assets/building.jpg"
import "@/app/globals.css"
import semilogopng from "../../../assets/semilogopng.png"
import Link from "next/link";
// import {Button} from "@mui/material";
import bimesalamat from "../../../assets/trustedby/bime-salamat.svg"
import {Button} from "@mui/joy";
export default function Hero() {
    return (
        <div className={"relative"}>
            <Image src={heroImage} alt={"hero image"} style={{height: "100vh", objectFit: "cover", width:"100vw"}}/>
            <div className={"absolute top-0 left-0 w-full h-full bg-[rgba(0,0,0,0.4)]"}></div>
            <div className={"absolute top-0 left-0 w-full  bg-[rgba(0,0,0,0.4)]"}>
                <nav className={"flex justify-around p-3 items-center gap-x-[40%]"}>
                    <div><Image src={semilogopng} alt={"logo"} width={50}/></div>
                    <ul className={"flex gap-5 text-white items-center"}>
                        <li><Link href={"#"}>خدمات ها</Link></li>
                        <li><Link href={"#"}>بلاگ</Link></li>
                        <li><Link href={"#"}>موقعیت مکانی</Link></li>
                        <li><Link href={"#"}>درباره ما</Link></li>
                        <li><Link href={"#"}>تماس با ما</Link></li>
                        <Link href={"/signin"} className={"bg-primary rounded px-4 py-1"}>ورود</Link>
                    </ul>

                </nav>
            </div>
            <div className={"absolute right-[10%] top-[20%] w-1/3 p-5 text-white flex flex-col gap-5 Button"}>
                <h1 className={"text-3xl"}>لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ</h1>
                <p className={"text-md"}> لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با استفاده از
                    طراحان گرافیک است، چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است، و برای شرایط
                    فعلی تکنولوژی مورد نیاز، و کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می باشد، کتابهای زیادی در
                    شصت و سه درصد گذشته حال و آینده، شناخت فراوان جامعه و متخصصان را می طلبد، تا با نرم افزارها شناخت
                    بیشتری را برای طراحان رایانه ای علی الخصوص طراحان خلاقی، و فرهنگ پیشرو در زبان فارسی ایجاد کرد، در
                    این صورت می توان امید داشت که تمام و دشواری موجود در ارائه راهکارها، و شرایط سخت تایپ به پایان رسد و
                    زمان مورد نیاز شامل حروفچینی دستاوردهای اصلی، و جوابگوی سوالات پیوسته اهل دنیای موجود طراحی اساسا
                    مورد استفاده قرار گیرد.</p>
                <Button variant={"solid"} className={"rounded-full w-fit font-bold bg-[#5c54a0]"} >دریافت نوبت</Button>
            </div>
            <div className={"absolute right-[10%] bottom-0 px-5"}>
                <h2 className={"text-white"}>شرکت ها و سازمان هایی که به ما اعتماد کردند : </h2>
                <div className={"flex items-center gap-5"}>
                    <Image src={bimesalamat} alt={""}  style={{
                        width:"200px",
                        height:"200px"
                    }}/>
                    <Image src={bimesalamat} alt={""}  style={{
                        width:"200px",
                        height:"200px"
                    }}/><Image src={bimesalamat} alt={""}  style={{
                        width:"200px",
                        height:"200px"
                    }}/><Image src={bimesalamat} alt={""}  style={{
                        width:"200px",
                        height:"200px"
                    }}/>
                </div>
            </div>
        </div>
    );
}
