"use client";

import EmailSent from '@/components/forms/forms/EmailSent'
import { ForgotPasswordForm } from '@/components/forms/forms/ForgotPasswordForm'
import { constants } from '@/constants/constants';
import React, { useState } from 'react'

const page = () => {

    const [renderComponent, setRenderComponent] = useState(constants.FORGOT_PASSWORD);

    const ForgotPswd = () => (
        <div>
         <div className="mb-[24px]">
            <h4 className="font-averta font-semibold text-[clamp(20px,4vw,30px)] leading-[100%] mb-[8px]">Forgot Password?</h4>
            <p>A reset link will be sent to your registered email address.</p>
        </div>
        <ForgotPasswordForm />
    </div>
    )

    const EmailSentComp = () => (
        <div>
         {/* <div className="mb-[24px]">
            <h4 className="font-averta font-semibold text-[clamp(20px,4vw,30px)] leading-[100%] mb-[8px]">Forgot Password?</h4>
            <p>A reset link will be sent to your registered email address.</p>
        </div> */}
        <EmailSent />
    </div>
    )

    const componentToRender = () => {
        switch (renderComponent) {
            case constants.FORGOT_PASSWORD:
               return <ForgotPswd />
            case constants.SENT_EMAIL:
               return <EmailSentComp />   
            default:
                return null
        }
    }

  return (
    <div>
        {componentToRender()}
    </div>
  )
}

export default page