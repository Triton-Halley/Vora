"use client";
import React, {useRef} from 'react';
import Image from "next/image";
import heroImage from "@/assets/building.jpg"
import {Box, FormControl, FormLabel, Input, Button} from "@mui/joy";

export default function Login() {
    const username = useRef<HTMLInputElement>();
    const password = useRef<HTMLInputElement>();
    return (
        <div className={"w-full flex justify-center items-center h-screen relative"}>
            <Image src={heroImage} alt={"background"} className={"blur-sm"} style={{
                objectFit: "cover",
                width: "100%",
                height: "100%"
            }}/>
            <div
                className={"absolute rounded flex justify-center flex-col items-center w-6/12 bg-background-overlay h-3/6 TextField-rounded"}>
                <FormControl>
                    <Box>
                        <FormLabel className={"text-white"}>نام کاربری</FormLabel>
                        <Input/>
                    </Box>
                    <Box>
                        <FormLabel className={"text-white"}>رمزعبور</FormLabel>
                        <Input/>
                    </Box>
                    <Box>
                        <Button variant={"soft"}>ورود</Button>
                    </Box>
                </FormControl>
            </div>
        </div>
    );
}