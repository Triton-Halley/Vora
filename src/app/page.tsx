"use client"
import Image from 'next/image'
import Hero from "@/components/home/header/Hero";
import Statistics from "@/components/home/statis/Statistics";
import OurDepartment from "@/components/home/our-department/OurDepartment";
import ServiceWeProvide from "@/components/home/service-we-provide/ServiceWeProvide";
import AffordablePrices from "@/components/home/affordable-prices/AffordablePrices";
import EmployeeAndInitiator from "@/components/home/hospital-initiator-employee/EmployeeAndInitiator";
import Footer from "@/components/home/footer/Footer";

export default function Home() {
    return (
        <>
            <Hero/>
            <Statistics/>
            <OurDepartment/>
            <ServiceWeProvide/>
            <AffordablePrices/>
            <EmployeeAndInitiator/>
            <Footer/>
        </>
    )
}
