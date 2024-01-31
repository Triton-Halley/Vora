"use client";
import React from "react";
import {SessionProvider} from "next-auth/react"
import Navigation from "@/components/dashboard/Navigation";


export default function DashboardLayout({children,}: { children: React.ReactNode }) {

    return (
        <SessionProvider>
            <div>
                <Navigation/>
                {children}
            </div>
        </SessionProvider>
    )
}