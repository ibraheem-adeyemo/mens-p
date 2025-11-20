import React, { ReactNode } from 'react';
import Image from 'next/image';

import AuthBackground from '../../../public/images/auth-bg.svg';
import { InterswitchDark } from '../../../public/brand';

const AuthLayout = ({ children }: { children: ReactNode }) => {
  return (
    <div className='font-averta bg-surface-primary flex min-h-screen justify-between overflow-hidden lg:h-screen'>
      <div className='relative h-screen w-full lg:block'>
            <Image
                src={AuthBackground}
                alt={'We simplify payments for you'}
                fill
                sizes='(min-width: 1024px) 50vw'
                quality={100}
                className='object-cover'
                />
        {/* Black Overlay */}
        <div className='absolute inset-0 z-10 bg-black opacity-75' />

        <div className='absolute inset-0 z-10 flex w-full items-center justify-between px-20 py-24'>
          <div className='m-auto flex flex-col !space-y-12 lg:w-1/2'>
            {/* Background Image */}
           
            <div className='logo-container'>
              {/* <InterswitchDark data-testid='dark-logo' /> */}
            </div>
            <div className='space-y-6'>
              <h1 className='text-[2.5rem] font-bold text-white'>
                Manage bank tenants
              </h1>
              <p className='text-white'>
                Welcome to PayLens! Manage banks and merchants
              </p>
            </div>
          </div>

          <div
            className='bg-surface-primary m-auto flex flex-col items-center justify-center rounded-xl shadow-lg lg:w-1/2'
            style={{ width: '600px', height: '625px' }}
          >
            <div className='w-full max-w-[500px] space-y-10 px-5'>{children}</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
