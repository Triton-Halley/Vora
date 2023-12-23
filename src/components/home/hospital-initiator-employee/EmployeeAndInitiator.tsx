import React from 'react';
import StatisticsInitiator from "@/components/home/hospital-initiator-employee/statis/StatisticsInitiator";
import "@/app/globals.css"
import ProfileCart from "@/components/home/hospital-initiator-employee/ProfileCart";
import person1 from "@/assets/person1.jpg"
import person2 from "@/assets/person2.jpg"
import Avatar from "@/components/home/hospital-initiator-employee/Avatar";

export default function EmployeeAndInitiator() {
    return (
        <div className={"w-full mb-10 flex justify-center"}>
            <div className={"w-10/12  flex items-center gap-10 flex-col initiator-bg rounded-lg"}>
                <StatisticsInitiator/>
                <div className={"w-10/12 shadow-over-element rounded-lg bg-[#efeef7]"}>
                    <div className={"w-full flex justify-center flex-col gap-10 items-center p-10"}>
                        <strong className={"text-4xl"}>لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم</strong>
                        <div className={"flex w-full justify-around"}>
                            <ProfileCart img={person1} name={"لورم"} position={"لورم ایپسوم متن ساختگی"}
                                         bio={"لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است"}/>
                            <ProfileCart img={person2} name={"لورم"} position={"لورم ایپسوم متن ساختگی"}
                                         bio={"لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است"}/>
                        </div>

                        <strong className={"text-3xl"}>لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت
                            چاپ</strong>
                        <div className={"grid grid-cols-12 gap-5 justify-center"}>
                            {Array.from({length: 30}).map((_,i) => {
                                return <Avatar key={i} img={person2}/>
                            })}
                        </div>
                        <p className={"text-xl font-semibold w-1/2 text-center"}> لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

