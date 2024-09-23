import React from 'react'
import SigninForm from './form/signin-form'
import style from "./signin.module.css"
export default function Signin() {
  return (
    <div className={[style.page, `w-full relative flex justify-center h-screen items-center `].join(" ")}>
      <div className={[style["blur-effect"], ` w-full h-full absolute top-0 left-0 z-10`].join("")}></div>
      <div className={[style["signin-box"], ` w-3/12 min-h-max shadow-lg p-10 rounded-xl z-20`].join(" ")}>
        <h1 className='w-full text-center font-bold text-2xl'>Login to Dashboard</h1>
        <SigninForm />
      </div>
    </div>
  )
}
