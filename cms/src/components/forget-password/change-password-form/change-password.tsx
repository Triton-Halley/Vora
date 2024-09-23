import React from 'react'
import style from "./change-password.module.css"
import ChangePasswordForm from './change-password-form'
export default function ChangePassword() {
    return (
        <div className={[style.page, `w-full relative flex justify-center h-screen items-center `].join(" ")}>
            <div className={[style["blur-effect"], ` w-full h-full absolute top-0 left-0 z-10`].join("")}></div>
            <div className={[style["signin-box"], ` w-3/12 min-h-max  shadow-lg p-10 rounded-xl z-20 `].join(" ")}>
                <ChangePasswordForm />
            </div>
        </div>
    )
}


