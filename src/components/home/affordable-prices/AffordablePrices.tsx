import React from 'react';
import AffordableList from "@/components/home/affordable-prices/AffordableList";

const a = [
    {
        title: "لورم ایپسوم متن ساختگی با تولید",
        description: "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است",
        id: 0,
    },
    {
        title: "لورم ایپسوم متن ساختگی با تولید",
        description: "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است",
        id: 1,
    },
    {
        title: "لورم ایپسوم متن ساختگی با تولید",
        description: "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است",
        id: 2,
    },
]
export default function AffordablePrices() {
    return (
        <div className={"w-full h-[800px] flex justify-center items-center"}>
            <div className={"w-10/12"}>
                <div className={"w-full flex justify-between h-[150px]"}>
                    <div className={"w-1/2"}>
                        <div className={"w-2/3"}>
                            <strong className={"text-4xl"}>لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت
                                چاپ</strong>
                        </div>
                    </div>
                    <div className={"w-1/2"}>
                        <p className={"text-gray-500 text-xl"}>لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ
                            و با
                            استفاده از طراحان گرافیک است
                            چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است و برای شرایط فعلی
                            تکنولوژی
                            مورد نیاز</p>
                    </div>
                </div>
                <div className={"w-full flex items-center"}>
                    <div className={"w-1/2"}>
                        <div
                            className={"w-8/12 h-[400px] rounded-2xl bg-white shadow-2xl flex justify-center items-center"}>VIDEO
                        </div>
                    </div>
                    <div className={"w-1/2 flex flex-col items-start gap-5"}>
                        {a.map(item => {
                            return <AffordableList key={item.title} title={item.title} description={item.description} id={item.id}/>
                        })}
                    </div>
                </div>
            </div>
        </div>
    );
}
