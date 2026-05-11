
import Heading from '@/app/(dashboard)/_components/heading'
import { UserIcon } from 'lucide-react'


export default function AccountPage (){
  return (<>
      <Heading title="Account Settings" icon={<UserIcon size={40}/>}/>
    </>
  )
}


