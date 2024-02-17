"use client";
import React, { useRef, useState } from 'react';
import { useRouter } from 'next/navigation'
import Image from "next/image";
import heroImage from "@/assets/building.jpg"
import { Box, FormControl, FormLabel, Input, Button } from "@mui/joy";
import VisibilityRoundedIcon from '@mui/icons-material/VisibilityRounded';
import VisibilityOffRoundedIcon from '@mui/icons-material/VisibilityOffRounded';
import { signIn } from "next-auth/react";
import Navigation from '../navigation/Navigation';

export default function Login() {
    const username = useRef<HTMLInputElement | null>(null);
    const password = useRef<HTMLInputElement | null>(null);
    const [showPassword, setShowPassword] = useState<boolean>(false);
    const router = useRouter()
    const [loading, setLoading] = useState(false)


    async function onSubmit() {
        setLoading(true)
        const result = await signIn("credentials", {
            redirect: false,
            username: username.current?.value,
            password: password.current?.value
        })
        setLoading(false)
        if (result) {
            if (result.ok) {
                router.push("/dashboard")
            }
        }
    }

    return (
        <div className={"w-full flex justify-center items-center h-screen relative"}>
            <Image src={heroImage} alt={"background"} className={"blur-sm"} style={{
                objectFit: "cover",
                width: "100%",
                height: "100%"
            }} />
            <div className='absolute z-50 top-0 w-full bg-[rgba(0,0,0,0.5)]'>
                <Navigation />
            </div>
            <div
                className={"absolute flex justify-center flex-col items-center w-6/12 bg-background-overlay h-3/6 TextField-rounded rounded-xl"}>
                <div className={"w-6/12 bg-background p-10 rounded-xl text-black"}>
                    <div className={"flex justify-center w-full text-2xl font-semibold my-5"}><h1>ورود</h1></div>
                    <div className={"flex flex-col gap-5"}>
                        <Box className={"flex flex-col gap-2"}>
                            <FormLabel className={" text-xl"}>نام کاربری</FormLabel>
                            <Input size={"lg"} slotProps={{
                                input: {
                                    ref: username
                                }
                            }} />
                        </Box>
                        <Box className={"flex flex-col gap-2"}>
                            <FormLabel className={"text-xl"}>رمز عبور</FormLabel>
                            <Input size={"lg"} type={showPassword ? "text" : "password"} slotProps={{
                                input: {
                                    ref: password
                                }
                            }} endDecorator={<>
                                <Box className={"bg-transparent cursor-pointer flex flex-col justify-center items-center"} onClick={() => setShowPassword((p) => !p)}>
                                    {showPassword ? <VisibilityOffRoundedIcon /> : <VisibilityRoundedIcon />}
                                </Box>
                            </>} />
                        </Box>
                        <Box className={"w-full flex justify-center"}>
                            <Button variant={"solid"} size={"lg"}
                                className={"bg-primary hover:bg-[#403b70] duration-300 hover:scale-105 transition-all w-36"} onClick={onSubmit}>{loading ? "loading ... " : "ورود"}</Button>
                        </Box>
                    </div>
                </div>
            </div>
        </div>
    );
}