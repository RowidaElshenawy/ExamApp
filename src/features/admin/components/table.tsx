import { Eye, Trash,PenLine ,Ellipsis,ArrowDownWideNarrow, ArrowDownAZ, CalendarArrowDown, ArrowUpAZ,CalendarArrowUp  } from "lucide-react";
import { DropdownMenuItem } from "../../../shared/components/ui/dropdown-menu";
import { DropdownMenuIcons } from "../../../shared/components/custom-ui/dropdown-menu";
import Link from "next/link"
import { AdminTableProps } from "@/features/admin/types/admin-table";
import Image from "next/image";
export default function AdminTable({onSort,data}:AdminTableProps){
    console.log(data)
    return(
        <table className="w-full  [&_th]:text-start [&_th]:py-2.5 [&_th]:px-4 [&_td]:py-2.5 [&_td]:px-4 bg-white font-geist-mono">
            <thead className="bg-blue-600 text-white text-sm font-medium p-4">
                <tr>
                    <th>Image</th>
                    <th>Title</th>
                    <th>Description</th>
                    <th className="flex">Sort 
                         <DropdownMenuIcons trigger={<ArrowDownWideNarrow color="white" className="pl-1.5"/>}>
                            <>
                                <DropdownMenuItem onClick={()=>onSort("title","desc")} className="p-4 text-gray-800 h-12.5 gap-1.5" >
                                    <ArrowDownAZ size={18}/>
                                    Title (descending)
                                </DropdownMenuItem>
                                <DropdownMenuItem onClick={()=>onSort("title","asc")} className="p-4 text-gray-800 h-12.5 gap-1.5" >
                                   <ArrowUpAZ size={18}/>
                                   Title (ascending)
                                </DropdownMenuItem>
                                <DropdownMenuItem onClick={()=>onSort("createdAt","desc")} className="p-4 text-gray-800 h-12.5 gap-1.5" >
                                   <CalendarArrowDown size={18}/>
                                   Newest (descending)
                                </DropdownMenuItem>
                                <DropdownMenuItem onClick={()=>onSort("createdAt","asc")} className="p-4 text-gray-800 h-12.5 gap-1.5" >
                                   <CalendarArrowUp size={18}/>
                                   Newest (ascending)
                                </DropdownMenuItem>
                            </>
                        </DropdownMenuIcons>
                    </th>
                </tr>
            </thead>
            <tbody>
                {data && data.map(item=>(
                <tr key={item.id} className="border border-b-gray-100 p-1.5 ">
                    <td className=" h-20 w-17.5" ><div className="relative w-full h-full">{item.image && (<Image alt={item.title} src={item.image}   fill className="object-contain"/>)}</div></td>
                    <td className="text-gray-800 text-sm">{item.title}</td>
                    <td className="text-gray-500 text-sm">{item.description}</td>
                    <td>
                        <DropdownMenuIcons trigger={<Ellipsis  size={18}  className="size-7.5 bg-gray-200 text-gray-800  p-1.5"/>}>
                            <>
                                <DropdownMenuItem className="p-4 text-gray-800 h-12.5 gap-1.5" asChild>
                                    <Link href="/account">
                                        <Eye color="green" size={16}/>
                                        View
                                    </Link>
                                </DropdownMenuItem>
                                <DropdownMenuItem className="p-4 text-gray-800 h-12.5 gap-1.5" >
                                    {/* <Link href=""> */}
                                        <PenLine color="blue" size={16}/>
                                    Edit
                                    {/* </Link> */}
                                </DropdownMenuItem>
                                <DropdownMenuItem variant="destructive" className="text-red-600 h-12.5 p-4 gap-1.5" >
                                    <Trash color="red" />
                                        Delete
                                </DropdownMenuItem>
                            </>
                        </DropdownMenuIcons>
                    </td>
                </tr>
                ))}
            </tbody>
        </table>
    )
}