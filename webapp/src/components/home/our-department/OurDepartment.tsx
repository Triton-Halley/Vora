"use client";
import React, { useCallback, useId, useState } from 'react';
import Department from "@/components/home/our-department/Department";
import departmentImage from "@/assets/departmentCover.jpg"
import useIsMobile from "@/hooks/useIsMobile";

export default function OurDepartment() {
    const { isMobile } = useIsMobile();
    const id = useId()
    const [openDepartment, setOpenDepartment] = useState<any[]>(Array.from({ length: 12 }, (i, index) => {
        return {
            title: `Department ${index}`,
            img: departmentImage,
            isActive: index === 0,
        }
    }));

    const updateDepartmentState = useCallback((title: string) => {
        setOpenDepartment((dep) => {
            const temp = [...dep];
            return temp.map(d => {
                if (d.title === title) {
                    d.isActive = true
                    return d;
                }
                return { ...d, isActive: false }
            })
        })
    }, [])
    console.log(isMobile)
    return (
        <div className={`w-full ${!isMobile ? "h-[500px]" : "h-max my-10"} flex flex-col items-center overflow-hidden`}>
            <strong className={"text-3xl"}>دپارتمان های ما</strong>
            <div className={`w-10/12 ${!isMobile ? "flex items-center justify-center" : "grid  max-sm:grid-cols-1 md:grid-cols-3 gap-2"}  pt-10`}>
                {openDepartment.map((dep, i) => {
                    return <Department key={`${id}- ${i}`} title={dep.title} img={dep.img} isActive={dep.isActive}
                        open={updateDepartmentState} isMobile={isMobile} />
                })}
            </div>
        </div>
    );
}
