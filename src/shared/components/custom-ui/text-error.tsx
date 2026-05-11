import { CircleX } from "lucide-react";

export default function TextError({textError}:{textError:string}){
    return(
        <p className="text-sm text-red-600 font-normal bg-red-50 border border-red-600 p-2.5 text-center relative mt-4"><CircleX size={18} className="absolute left-1/2 top-0 -translate-y-1/2 -translate-x-1/2"/>{textError}</p>
    )
}