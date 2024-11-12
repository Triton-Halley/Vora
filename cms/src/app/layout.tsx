import { Toaster } from 'sonner'
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { env } from "@/env.mjs";
import Providers from "./providers";
import Navigation from "@/components/cms/navigation/Navigation";
import Header from "@/components/cms/Header";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
    title: "Triton CMS",
    description: "This is Triton CMS",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html
            lang={env.NEXT_PUBLIC_SITE_LANGUAGE}
            dir={env.NEXT_PUBLIC_LAYOUT_DIRECTION}
            className='h-full bg-white'
        >

            <body className="h-full">
                <Providers>
                    <div className="overflow-hidden">
                        {children}
                    </div>
                    <Toaster richColors position="top-right" />
                </Providers>
            </body>
        </html>
    );
}
