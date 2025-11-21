'use client'

import { LoginForm } from '@/components/forms/forms/LoginForm'
import { useState } from 'react'

export default function LoginPage() {
  return(
    <div>
        <div className="mb-[24px]">
            <h4 className="font-averta font-semibold text-[clamp(20px,4vw,30px)] leading-[100%] mb-[8px]">Log In</h4>
            <p>Welcome back! Enter your details to access dashboard </p>
        </div>
        <LoginForm />
    </div>
  )
}
