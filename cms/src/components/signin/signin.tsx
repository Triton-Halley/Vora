import React from 'react'
import SigninForm from './form/signin-form'
import style from "./signin.module.css"
import backgroundImage from "@/config/assets/images/background.jpg"
import Image from 'next/image'
export default function Signin() {
  return (
    <div className={[`w-full relative flex justify-center h-screen items-center `].join(" ")}>
      <Image src={backgroundImage} alt='background' fill className="absolute inset-0 blur-sm brightness-75 -z-10 h-full w-full object-cover object-top" />
      <div className={[style["signin-box"], ` w-3/12 min-h-max shadow-lg p-10 rounded-xl z-20`].join(" ")}>
        <h1 className='w-full text-center font-bold text-2xl'>Login to Dashboard</h1>
        <SigninForm />
      </div>
    </div>
  )
}
