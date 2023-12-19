"use client"
import Image from 'next/image'
import Hero from "@/components/home/header/Hero";
import Statistics from "@/components/home/statis/Statistics";
import OurDepartment from "@/components/home/our-department/OurDepartment";

export default function Home() {
    return (
        <>
            <Hero/>
            <Statistics/>
            <OurDepartment/>
        </>
    )
}
