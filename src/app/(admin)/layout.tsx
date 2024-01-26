import {Metadata} from "next";
import React from "react";


export const metadata: Metadata = {
    title: 'داشبورد',
    description: 'بیمارستان فوق تخصصی المهدی',
    robots: {
        index: false,
        follow: false,
        googleBot: {
            index: false,
            follow: false
        },
    }
}

export default function AdminLayout({children,}: { children: React.ReactNode }) {
    return (
        <div>
            {children}
        </div>
    )
}