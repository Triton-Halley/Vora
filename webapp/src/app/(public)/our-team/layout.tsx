import Hero from "@/components/hero/Hero";
import React, { ReactNode } from "react";
import heroImage from "../../../assets/building.jpg";
import Navigation from "@/components/navigation/navigation";

export interface IPartnershipAndCooperationLayoutProps {
  children: ReactNode;
}

export default function PartnershipAndCooperationLayout({
  children,
}: IPartnershipAndCooperationLayoutProps) {
  return (
    <>
      <div className="bg-white text-gray-900 z-[60]">
        <Navigation color="text-black" />
      </div>
      <Hero
        image={heroImage}
        description="تنوع با هدف بهبود ابزارهای کاربردی می باشد، کتابهای زیادی در
                    شصت و سه درصد گذشته حال و آینده، شناخت فراوان جامعه و متخصصان را می طلبد، تا با نرم افزارها شناخت
                    بیشتری را برای طراحان رایانه ای علی الخصوص طراحان خلاقی، و فرهنگ پیشرو در زبان فارسی ایجاد کرد، در
                    این صورت می توان امید داشت که تمام و دشواری موجود در ارائه راهکارها، و شرایط سخت تایپ به پایا"
        title="متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ"
      />
      {children}
    </>
  );
}
