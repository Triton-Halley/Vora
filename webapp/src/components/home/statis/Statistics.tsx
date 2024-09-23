import React from 'react';

export default function Statistics() {
    return (
        <div className={"w-full h-[300px] flex justify-around items-center  gap-5"}>
            <div className={"w-fit flex flex-col items-center gap-3"}>
                <strong className={"text-4xl"}>10</strong>
                <p>دپارتمان های تخصصی </p>
                <div className={"flex relative items-center w-full"}>
                    {/*<div className={"bg-red-500  rotate-3  w-full h-0.5"}></div>*/}
                    <div className={"bg-red-500 w-full h-0.5"}></div>
                    {/*<div className={"absolute left-0 -translate-y-[30%] bg-red-500 w-3 h-3 rotate-45"}></div>*/}
                </div>
            </div>
            <div className={"w-fit flex flex-col items-center gap-3"}>
                <strong className={"text-4xl"}>+5000</strong>
                <p>عملیات جراحی موفق </p>
                <div className={"flex relative items-center w-full"}>
                    {/*<div className={"bg-yellow-300  rotate-3  w-full h-0.5"}></div>*/}
                    <div className={"bg-yellow-300 w-full h-0.5"}></div>
                    {/*<div className={"absolute left-0 -translate-y-[30%] bg-yellow-300 w-3 h-3 rotate-45"}></div>*/}
                </div>
            </div>
            <div className={"w-fit flex flex-col items-center gap-3"}>
                <strong className={"text-4xl"}>25</strong>
                <p>سال های فعالیت </p>
                <div className={"flex relative items-center w-full"}>
                    <div
                        // className={"bg-purple-950  rotate-3  w-full h-0.5"}></div>
                        className={"bg-purple-950 w-full h-0.5"}></div>
                    {/*<div className={"absolute left-0 -translate-y-[30%] bg-purple-950 w-3 h-3 rotate-45"}></div>*/}
                </div>
            </div>
            <div className={"w-fit flex flex-col items-center gap-3"}>
                <strong className={"text-4xl"}>+200</strong>
                <p>برنامه اطلاع رسانی جامعه </p>
                <div className={"flex relative items-center w-full"}>
                    <div
                        // className={"bg-green-500  rotate-3  w-full h-0.5"}></div>
                        className={"bg-green-500 w-full h-0.5"}></div>
                    {/*<div className={"absolute left-0 -translate-y-[30%] bg-green-300 w-3 h-3 rotate-45"}></div>*/}
                </div>
            </div>
        </div>
    );
}
