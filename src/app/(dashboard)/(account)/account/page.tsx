'use client'
import TellUsMoreAboutYou from '@/shared/components/custom-ui/tell-us-more-about-you'
import Heading from '@/app/(dashboard)/_components/heading'
import AccountSidebar from '@/features/diploma/components/account-sidbar'
import {  UserIcon } from 'lucide-react'
import useDiplomaMoreAboutYou from '@/features/diploma/hooks/use-diploma-more-about-you'
import { useState } from 'react'
import { toast } from 'sonner'


export default function AccountPage (){

  const{form,onSubmit,userName,email,firstNameError,lastNameError,phoneError,globalError}=useDiplomaMoreAboutYou()
  return (<>
      {/* <Heading title="Account Settings" icon={<UserIcon size={40}/>}/> */}
      {/* <section className="flex flex-col lg:flex-row gap-6"> */}
        {/* <AccountSidebar/> */}
        {/* <div className='grow bg-white p-6'> */}
          <TellUsMoreAboutYou key="accountForm" form={form} onSubmit={onSubmit} title="userAccount" userName={userName} email={email} firstNameError={firstNameError} lastNameError={lastNameError} phoneError={phoneError} globalError={globalError}/>
        {/* </div> */}
      {/* </section> */}
    </>
  )
}


