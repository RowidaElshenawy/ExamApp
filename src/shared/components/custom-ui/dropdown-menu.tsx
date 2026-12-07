"use client";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/shared/components/ui/dropdown-menu"
import { DropdownMenuIconsProps } from "@/shared/types/custom-ui";

import {  useSession } from "next-auth/react"


export function DropdownMenuIcons({trigger,children}: DropdownMenuIconsProps) {
  const session =useSession();
  // console.log(session?.data?.user.role)
  return (
    <DropdownMenu >
      <DropdownMenuTrigger className="text-gray-500">
        {trigger}
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-65.75 ">
       {children}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
