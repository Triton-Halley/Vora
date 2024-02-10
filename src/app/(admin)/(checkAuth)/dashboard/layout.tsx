"use client";
import React from "react";
import { SessionProvider } from "next-auth/react"
import Navigation from "@/components/dashboard/Navigation";
import Header from "@/components/dashboard/Header";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function DashboardLayout({ children, }: { children: React.ReactNode }) {
    const { status , data } = useSession();
    const router = useRouter();
    if (status === "loading") {
        return <div>
            Loading ...
        </div>
    } else if (status === "unauthenticated") {
        router.push("/signin")
        // return ;
    } else {
        console.log(data);
        return (
            <div className="flex w-full min-h-screen max-h-full overflow-hidden">
                <Navigation />
                <div className="w-full">
                    <Header />
                    <div className="w-full h-full ">
                        {children}
                    </div>
                </div>
            </div>

        )
    }

}