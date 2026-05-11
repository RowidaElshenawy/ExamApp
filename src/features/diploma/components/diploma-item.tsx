import { cn } from "@/shared/lib/utils/tailwind-cn";
import Image from "next/image";
import { DiplomaItemProps } from "../types/diploma";
import { useRouter } from "next/navigation";

export default function DiplomaItem({diploma}:DiplomaItemProps){ 
    const router =useRouter()
return(
    <article onClick={()=>router.push(`/exams?diplomaId=${diploma.id}`)} className={cn("min-h-96 p-2.5 cursor-pointer  flex flex-col justify-end relative",!diploma.image && "bg-blue-50")}>
        {/* image */}
        {diploma.image && <Image src={diploma.image} alt={diploma.title} fill className="object-cover" sizes="(max-width:768px) 90vw,400vw" />}
        {/* content */}
        <div className="absolute text-white  bottom-0 left-0 right-0 space-y-1 max-h-24.5 hover:max-h-69.5 group bg-blue-1 blur-in-md p-4 mx-2.5 mb-2.5 overflow-hidden transition-all duration-200">
            {/* title */}
            <p className="text-xl font-semibold">{diploma.title}</p>
            {/* discription */}
            <p className="text-sm font-normal  line-clamp-2 group-hover:overflow-auto group-hover:line-clamp-none">{diploma.description}</p>
        </div>

    </article>
)
}