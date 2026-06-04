import { DiplomaButtonProps } from "@/shared/types/custom-ui";
import Link from "next/link";

export default function DiplomaButton({handle,className,title,disabled,icon,type="button",isActive}:DiplomaButtonProps){
    // active  text-blue-600 bg-blue-50
    return(   
     <button type={type} onClick={handle} disabled={disabled} className= {`${title === "Profile"||title === "Change Password" ? "text-base font-normal justify-start gap-3 px-4 py-2.5" :"justify-center"} ${isActive?"bg-blue-50 text-blue-600":""} cursor-pointer flex  items-center gap-2.5 h-11.5 w-full ${className} `}> {title !== "Next" && icon} {title==="Profile"?<Link href="/account">{title}</Link>:title==="Change Password"?<Link href="/change-password">{title}</Link>:title} {title === "Next" && icon}</button>
    )
}
