import React from 'react'
import Insurance from './Insurance'

import saderat from "@/assets/Insurance-icons/Saderat.png"
import artesh from "@/assets/Insurance-icons/artesh.png"
import asia from "@/assets/Insurance-icons/asia.png"
import atiesazan from "@/assets/Insurance-icons/atiesazan.png"
import bankmarkazi from "@/assets/Insurance-icons/bankmarkazi.png"
import bankmeli from "@/assets/Insurance-icons/bankmeli.png"
import dana from "@/assets/Insurance-icons/dana.png"
import hafez from "@/assets/Insurance-icons/hafez.png"
import iran from "@/assets/Insurance-icons/iran.png"
import keshavarzi from "@/assets/Insurance-icons/keshavarzi.png"
import khadamatdarmani from "@/assets/Insurance-icons/khadamatdarmani.png"
import mellat from "@/assets/Insurance-icons/melat.png"
import moalem from "@/assets/Insurance-icons/moalem.png"
import parsian from "@/assets/Insurance-icons/parsian.png"
import kosar from "@/assets/Insurance-icons/kosar.png" //remove
import tamin from "@/assets/Insurance-icons/tamin.png"
import tejarat from "@/assets/Insurance-icons/tejarat.png"
import tejaratno from "@/assets/Insurance-icons/tejaratno.png"
import toseesaderat from "@/assets/Insurance-icons/toseesaderat.png"


export default function InsurancesSupport() {
    return (
        <div className='w-full flex justify-center items-center mt-20'>
            <div className='w-8/12 flex flex-col gap-5 max-xl:w-8/12 max-sm:w-[96%]'>
                <h3 className='text-primary font-bold text-center text-xl'>بیمه های طرق قرارداد آزمایشگاه میلاد</h3>
                <p className='text-gray-500 text-center text-lg'>به منظور رفاه حال بیماران و کاهش پرداخت مستقیم هزینه های درمانی آنها در تلاشی پیگیرانه از سوی مدیران آزمایشگاه تخصصی میلاد با اکثر بیمه های خدمات درمانی توانسته است قرارد عقد نماید .</p>
                <div className='flex flex-wrap gap-x-10 gap-y-16 justify-center '>
                    <Insurance logo={saderat} name='بیمه بانک صادرات' />
                    <Insurance logo={artesh} name='بیمه نیروهای مسلح' />
                    <Insurance logo={asia} name='بیمه آسیا' />
                    <Insurance logo={atiesazan} name='بیمه آتیه سازان حافظ' />
                    <Insurance logo={bankmarkazi} name='بیمه بانک مرکزی' />
                    <Insurance logo={bankmeli} name='بیمه بانک ملی' />
                    <Insurance logo={dana} name='بیمه دانا' />
                    <Insurance logo={hafez} name='بیمه حافظ' />
                    <Insurance logo={iran} name='بیمه ایران' />
                    <Insurance logo={keshavarzi} name='بیمه بانک کشاورزی' />
                    <Insurance logo={khadamatdarmani} name='بیمه خدمات درمانی' />
                    <Insurance logo={mellat} name='بیمه ملت' />
                    <Insurance logo={moalem} name='بیمه معلم' />
                    <Insurance logo={parsian} name='بیمه پارسیان' />
                    <Insurance logo={kosar} name='بیمه کوثر' />
                    <Insurance logo={tamin} name='بیمه تامین اجتماعی' />
                    <Insurance logo={tejarat} name='بیمه بانک تجارت' />
                    <Insurance logo={tejaratno} name='بیمه تجارت نو' />
                    <Insurance logo={toseesaderat} name='بیمه بانک توسعه صادرات' />
                </div>
            </div>
        </div>
    )
}
