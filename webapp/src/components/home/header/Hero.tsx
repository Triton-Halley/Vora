import React from "react";
import Image from "next/image";
import heroImage from "../../../assets/building.jpg";
import "@/app/globals.css";
import semilogopng from "../../../assets/semilogopng.png";
import Link from "next/link";
// import {Button} from "@mui/material";
import bimesalamat from "../../../assets/trustedby/bime-salamat.svg";
import Navigation from "@/components/navigation/navigation";
import style from "./Hero.module.css"

export default function Hero() {
  return (
    <div className={[style.container, "h-screen max-h-max min-h-screen max-sm:h-max"].join(" ")}>
      <div
        className={
          "w-full bg-[rgba(0,0,0,0.4)] pt-5 z-50"
        }
      >
        <Navigation />
      </div>
      <div
        className={
          "p-5 text-white flex justify-center items-center w-full h-full"
        }
        style={{
          height: "100%"
        }}
      >
        <div className="text-center flex flex-col gap-3 items-center sm:8/12 md:w-6/12">
          <h1 className={"text-3xl font-semibold"}>
            لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ
          </h1>
          <p className={"text-lg mb-2"}>
            لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با
            استفاده از طراحان گرافیک است، چاپگرها و متون بلکه روزنامه و مجله در
            ستون و سطرآنچنان که لازم است، و برای شرایط فعلی تکنولوژی مورد نیاز، و
            کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می باشد، کتابهای زیادی
            در شصت و سه درصد گذشته حال و آینده، شناخت فراوان جامعه و متخصصان را می
            طلبد، تا با نرم افزارها شناخت بیشتری را برای طراحان رایانه ای علی
            الخصوص طراحان خلاقی، و فرهنگ پیشرو در زبان فارسی ایجاد کرد، در این
            صورت می توان امید داشت که تمام و دشواری موجود در ارائه راهکارها، و
            شرایط سخت تایپ به پایان رسد و زمان مورد نیاز شامل حروفچینی دستاوردهای
            اصلی، و جوابگوی سوالات پیوسته اهل دنیای موجود طراحی اساسا مورد استفاده
            قرار گیرد.
          </p>
          <Link
            href={"/partnership-cooperation"}
            className={"rounded-full w-fit bg-[#5c54a0] p-2 hover:ring-1 ring-0 ring-cyan-300 transition-colors duration-300"}
          >
            درخواست همکاری
          </Link>
        </div>
      </div>
    </div>
  );
}
