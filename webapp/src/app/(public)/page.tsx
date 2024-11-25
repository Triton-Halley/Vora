import React from 'react';
import Hero from "@/components/home/header/Hero";
import Statistics from "@/components/home/statis/Statistics";
import OurDepartment from "@/components/home/our-department/OurDepartment";
import AffordablePrices from "@/components/home/affordable-prices/AffordablePrices";
import EmployeeAndInitiator from "@/components/home/hospital-initiator-employee/EmployeeAndInitiator";
import QuickActionService from '@/components/home/quick-action-service/quick-action-service';


export default function Home() {
    return (
        <>
            <Hero />
            <Statistics />
            <OurDepartment />
            <QuickActionService />
            <AffordablePrices />
            <EmployeeAndInitiator />
        </>
    )
}
