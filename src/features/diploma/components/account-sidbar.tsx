'use client'
import { CircleUserRound, Lock, LogIn } from "lucide-react";
import DiplomaButton from "./diploma-button";
import { signOut } from "next-auth/react";
import { usePathname } from "next/navigation";

export default function AccountSidebar(){
    const pathname=usePathname();
    const handleLogout=()=>{
        signOut({
                callbackUrl:'/login'
            })
    }
    return(
        <aside className="lg:w-70.5 bg-white p-6 lg:h-178.25 flex flex-col justify-between">
            <div>
                <DiplomaButton isActive={pathname==="/account"} className="text-gray-500 mb-2.5" title="Profile" icon={<CircleUserRound size={24}/>}/>
                <DiplomaButton isActive={pathname==="/change-password"} className="text-gray-500 "  title="Change Password" icon={<Lock size={24} />}/>
            </div>
            <DiplomaButton handle={()=>handleLogout()} className="bg-red-50 text-red-600"   title="Logout" icon={<LogIn size={24} />}/>
        </aside>
    )
}