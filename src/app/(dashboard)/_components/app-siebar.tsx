'use client'
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupAction,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/shared/components/ui/sidebar"
import { FolderCode, GraduationCap, Plus, UserIcon } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { DropdownMenu } from "radix-ui"
import { DropdownMenuIcons } from "./dropdown-menu"
import { usePathname, useRouter } from "next/navigation"

export function AppSidebar() {
  const path=usePathname()
  const router=useRouter()
  return (
    <Sidebar  className="bg-blue-50 p-10">
      <SidebarHeader className="bg-blue-50 pt-0 pl-0 pr-22 pb-15">
        <div >
          <Image   src="/images/logo.png" alt="logo" width={192} height={37}/>
        </div>
        <span className="flex items-center gap-1 text-blue-600 font-semibold text-xl pt-3">
          <FolderCode size={30} />
          <h2 >Exam App</h2>
        </span>
      </SidebarHeader>

      <SidebarContent className="bg-blue-50 ">
        <SidebarGroup className="p-0">
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem >
                <SidebarMenuButton onClick={()=>router.push('/')}  isActive={path==="/"}   >
                <GraduationCap /> Diplomas
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton onClick={()=>router.push('/account')} isActive={path==='/account'} >
                  <UserIcon /> Account Settings
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="flex flex-row justify-between p-0 bg-blue-50 h-13.5">
        <div className="flex  gap-2.5">
          <div className="w-13.5 border border-blue-600">
            {/* image */}
            <h1>image</h1>
          </div>
          {/* userinfo */}
          <div className="flex flex-col">
            <span className="text-base font-medium text-blue-600 ">firstname</span>
            <span className="text-sm font-normal text-gray-500 ">email</span>
          </div>

        </div>
        {/* dropdownmenu */}
        <DropdownMenuIcons/>
      </SidebarFooter>
    </Sidebar>
  )
}