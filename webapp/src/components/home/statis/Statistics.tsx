import React from 'react';

export default function Statistics() {
    return (
        <div className={"w-full min-h-[300px] flex flex-col justify-around items-center  gap-5 md:flex-row p-5"}>
            <div className={"text-center space-y-3 p-5 xl:w-fit"}>
                <strong className={"text-4xl"}>10</strong>
                <p>دپارتمان های تخصصی </p>
                <div className={"flex relative items-center w-full"}>
                    <div className={"bg-red-500 w-full h-0.5"}></div>
                </div>
            </div>
            <div className={"w-fit flex flex-col items-center gap-3"}>
                <strong className={"text-4xl"}>+5000</strong>
                <p>عملیات جراحی موفق </p>
                <div className={"flex relative items-center w-full"}>
                    <div className={"bg-yellow-300 w-full h-0.5"}></div>
                </div>
            </div>
            <div className={"w-fit flex flex-col items-center gap-3"}>
                <strong className={"text-4xl"}>25</strong>
                <p>سال های فعالیت </p>
                <div className={"flex relative items-center w-full"}>
                    <div
                        className={"bg-purple-950 w-full h-0.5"}></div>
                </div>
            </div>
            <div className={"w-fit flex flex-col items-center gap-3"}>
                <strong className={"text-4xl"}>+200</strong>
                <p>برنامه اطلاع رسانی جامعه </p>
                <div className={"flex relative items-center w-full"}>
                    <div
                        className={"bg-green-500 w-full h-0.5"}></div>
                </div>
            </div>
        </div>
    );
}
