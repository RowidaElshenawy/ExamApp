import { DiplomaButtonProps } from "@/shared/types/custom-ui";

export default function DiplomaButton({handle,className,title,disabled,icon}:DiplomaButtonProps){
    return(   
     <button onClick={handle} disabled={disabled} className= {`${className}  cursor-pointer flex justify-center items-center gap-2.5 h-11.5 w-full`}> {title === "Previous" && icon} {title} {title === "Next" && icon}</button>
    )
}
