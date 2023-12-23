import React from 'react';
import Link from "next/link";
import Image from "next/image";
import semilogopng from "../../../assets/semilogopng.png"
import {Button, TextField} from "@mui/material";

export default function Footer() {
    return (
        <div className={"w-full flex justify-center flex-col items-center"}>

            <div className={"bg-white rounded-lg flex justify-center items-center h-[400px] -mb-[5%] w-2/3 z-10"}>
                VIDEO
            </div>

            <footer className={"w-full h-[500px] bg-secondary p-5 flex justify-around gap-x-[30%] items-center"}>
                <div className={"flex flex-col items-start gap-10"}>
                    <div><Image src={semilogopng} alt={"logo"} style={{
                        width: "100px"
                    }}/></div>
                    <div>
                        <ul className={"flex gap-5 "}>
                            <li><Link href={"#"}>خدمات ها</Link></li>
                            <li><Link href={"#"}>بلاگ</Link></li>
                            <li><Link href={"#"}>موقعیت مکانی</Link></li>
                            <li><Link href={"#"}>درباره ما</Link></li>
                            <li><Link href={"#"}>تماس با ما</Link></li>
                        </ul>
                    </div>
                    <div>
                        <ul className={"flex gap-5 "}>
                            <li><Link className={"underline"} href={"#"}>لورم</Link></li>
                            <li><Link className={"underline"} href={"#"}>لورم ایپسوم</Link></li>
                            <li><Link className={"underline"} href={"#"}>لورم ایپسوم متن</Link></li>
                        </ul>
                    </div>
                </div>
                <div className={"flex flex-col gap-4"}>
                    <p>لورم ایپسوم متن ساختگی با تولید سادگی</p>
                    <div className={"flex items-center gap-5 TextField-rounded Button"}>
                        <TextField type={"email"} variant={"outlined"} size={"small"} inputMode={"email"} sx={{
                            bgcolor: "#fff",
                            borderRadius: "8px"
                        }} inputProps={{}} placeholder={"ایمیل خود را وارد کنید"}/>
                        <Button variant={"contained"} className={"bg-primary rounded-lg"}>عضویت</Button>
                    </div>
                    <p>لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ</p>
                    <p>Gharin CO </p>
                </div>
            </footer>
        </div>
    );
}
