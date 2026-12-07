'use client'
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/shared/components/ui/sidebar"
import {
  DropdownMenuItem,
  DropdownMenuSeparator,
} from "@/shared/components/ui/dropdown-menu"
import { FolderCode, GraduationCap, BookOpenCheck ,Logs ,
  EllipsisVertical,
  UserIcon,
  Bolt ,
  LogIn } from "lucide-react"

import Image from "next/image"
import Link from "next/link"
import { DropdownMenuIcons } from "../../../shared/components/custom-ui/dropdown-menu"
import { usePathname, useRouter } from "next/navigation"
import { useSession } from "next-auth/react"
import { signOut } from "next-auth/react";
import { cn } from "@/shared/lib/utils/tailwind-cn";
export function AppSidebar() {
  const classNameAdmin="data-[active=true]:bg-gray-700 data-[active=true]:text-white data-[active=true]:border-gray-400 hover:bg-gray-700 hover:border-gray-400 "
  const path=usePathname()
  const router=useRouter()
  const session =useSession()
  const role = session?.data?.user.role;
  const isAdmin = role === "ADMIN" ;
  const isUser = role === "USER";
  return (
    <Sidebar  className={cn(
      "p-10",
      isAdmin ? "bg-gray-800" : "bg-blue-50"
    )}>
      <SidebarHeader className={cn(isAdmin ?"bg-gray-800":"bg-blue-50" ,"pt-0 pl-0 pr-22 pb-15")}>
        <div >
          <Image   src="/images/logo.png" alt="logo" width={192} height={37}/>
        </div>
        <span className={cn("flex items-center gap-1  font-semibold text-xl pt-3",isAdmin?"text-white":"text-blue-600")}>
          <FolderCode size={30} />
          <h2 >Exam App</h2>
        </span>
      </SidebarHeader>

      <SidebarContent className={cn(isAdmin?"bg-gray-800":"bg-blue-50 ")}>
        <SidebarGroup className="p-0">
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem >
                <SidebarMenuButton onClick={()=>router.push('/')}  isActive={path==="/"}  className={cn(isAdmin && classNameAdmin)} >
                <GraduationCap /> Diplomas
                </SidebarMenuButton>
              </SidebarMenuItem>
              {isAdmin && 
                <SidebarMenuItem >
                  <SidebarMenuButton className={cn(isAdmin && classNameAdmin)} onClick={()=>router.push('/exams')}  isActive={path==="/exams"}   >
                    <BookOpenCheck /> Exams
                  </SidebarMenuButton>
                </SidebarMenuItem>
              }
              <SidebarMenuItem>
                <SidebarMenuButton className={cn(isAdmin && classNameAdmin)} onClick={()=>router.push('/account')} isActive={path==='/account'|| path==="/change-password"} >
                  <UserIcon /> Account Settings
                </SidebarMenuButton>
              </SidebarMenuItem>
              {isAdmin &&
                <SidebarMenuItem >
                  <SidebarMenuButton className={cn(isAdmin && classNameAdmin)} onClick={()=>router.push('/audit')}  isActive={path==="/audit"}   >
                    <Logs /> Audit Log
                  </SidebarMenuButton>
                </SidebarMenuItem>
              }
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className={cn("flex flex-row justify-between p-0  h-13.5",isAdmin?"bg-gray-800":"bg-blue-50")}>
        <div className="flex  gap-2.5">
          <div className={cn(isAdmin?"border-gray-400":"border-blue-600","w-13.5 border ")}>
            {/* image */}
            <h1>image</h1>
          </div>
          {/* userinfo */}
          <div className="flex flex-col">
            <span className={cn(isAdmin?"text-white":"text-blue-600","text-base font-medium  ")}>{session?.data?.user.firstName}</span>
            <span className="text-sm font-normal text-gray-500 ">{session?.data?.user.email}</span>
          </div>

        </div>
        {/* dropdownmenu */}
        <DropdownMenuIcons trigger={<EllipsisVertical size={18} />}>
        <>
          <DropdownMenuItem className="p-4 text-gray-800 h-12.5 gap-1.5" asChild>
              <Link href="/account">
                <UserIcon color="#F3F4F6" size={18} />
                Account
              </Link>
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          {session?.data?.user.role!=="USER" && <>
          <DropdownMenuItem className="p-4 text-gray-800 h-12.5 gap-1.5" >
            {/* <Link href=""> */}
              <Bolt color="#F3F4F6" size={18} />
              Dashboard
            {/* </Link> */}
          </DropdownMenuItem>
          <DropdownMenuSeparator /></>}
          <DropdownMenuItem variant="destructive" className="text-red-600 h-12.5 p-4 gap-1.5" onClick={()=>signOut({callbackUrl:"/login"})}>
            <LogIn color="#f88b8b" size={18}/>
            Logout
          </DropdownMenuItem>
          </>
        </DropdownMenuIcons>
      </SidebarFooter>
    </Sidebar>
  )
}