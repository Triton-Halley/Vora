"use client";
import React, {useCallback, useState} from 'react';
import Department from "@/components/home/our-department/Department";
import departmentImage from "@/assets/departmentCover.jpg"
import {any} from "prop-types";

export default function OurDepartment() {
    const [openDepartment, setOpenDepartment] = useState<any[]>(Array.from({length: 12}, (i, index) => {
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
                return {...d, isActive: false}
            })
        })
    }, [])
    return (
        <div className={"w-full h-[500px] flex flex-col items-center "}>
            <strong className={"text-3xl"}>دپارتمان های ما</strong>
            <div className={"w-10/12 flex items-center justify-center pt-10"}>
                {openDepartment.map((dep) => {
                    return <Department key={dep.title} title={dep.title} img={dep.img} isActive={dep.isActive}
                                       open={updateDepartmentState}/>
                })}
            </div>
        </div>
    );
}
