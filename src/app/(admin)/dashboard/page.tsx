"use client";
import React from 'react';
import {useSession} from "next-auth/react";
import {useRouter} from "next/navigation";

const Page = () => {
    const {status} = useSession();
    const router = useRouter();
    if(status === "unauthenticated"){
        router.push("/signin")
    }
    if(status === "loading"){
        return <div>
            Loading ...
        </div>
    }
    return (
        <div>
           dashboard
        </div>
    );
};

export default Page;