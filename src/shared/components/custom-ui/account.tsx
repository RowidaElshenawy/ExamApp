'use client'

import useDiplomaMoreAboutYou from "@/features/diploma/hooks/use-diploma-more-about-you"
import TellUsMoreAboutYou from "./tell-us-more-about-you"



export default function Account(){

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


