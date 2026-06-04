import TellUsMoreAboutYou from '@/shared/components/custom-ui/tell-us-more-about-you'
import Heading from '@/app/(dashboard)/_components/heading'
import AccountSidebar from '@/features/diploma/components/account-sidbar'
import {  UserIcon } from 'lucide-react'

export default function ProfileLayout({children}:{children:React.ReactNode}){
    return(
        <>
            <Heading title="Account Settings" icon={<UserIcon size={40}/>}/>
            <section className="flex flex-col lg:flex-row gap-6">
                <AccountSidebar/>
                <div className='grow bg-white p-6'>
                    {children}
                </div>
            </section>
        </>
    )
}