import React from 'react';
import StatisticsItem from "@/components/home/hospital-initiator-employee/statis/StatisticsItem";

const a = [
    {
        tag: "لورم",
        title: "153",
        description: "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است"
    }, {
        tag: "لورم",
        title: "555",
        description: "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است"
    }, {
        tag: "لورم",
        title: "10",
        description: "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است"
    },
]

export default function StatisticsInitiator() {
    return (
        <div className={"w-full"}>
            <div className={"w-full flex items-center bg-secondary justify-around px-5 py-10 rounded-lg"}>
                {a.map((item, i) => {
                    return <StatisticsItem key={item.tag + i} tag={item.tag} title={item.title}
                                           description={item.description}/>
                })}
            </div>

        </div>
    );
}
