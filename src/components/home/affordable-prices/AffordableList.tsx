import React from 'react';
import Link from "next/link";
import ArrowBackIosNewRoundedIcon from '@mui/icons-material/ArrowBackIosNewRounded';

function AffordableList({title, description, id}: { title: string; description: string; id: number }) {
    return (
        <div className={"w-full flex flex-col items-start gap-5"}>
            <div className={"w-full flex justify-between"}>
                <div><strong className={"text-xl"}>{title}</strong></div>
                <div className={"text-primary font-bold"}><Link href={`#/${id}`}>بیشتر
                    بدانید <ArrowBackIosNewRoundedIcon/></Link></div>
            </div>
            <div>
                <p className={"text-gray-500"}>{description}</p>
            </div>
        </div>
    );
}

export default AffordableList;