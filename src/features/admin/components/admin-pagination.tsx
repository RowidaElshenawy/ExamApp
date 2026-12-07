"use client"

import { Button } from "@/shared/components/ui/button"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { AdminPaginationProps } from "../types/admin-pagination"


export function AdminPagination({currentPage,lastPage,setCurrentPage,total,start,end}:AdminPaginationProps) {
  const handlePrev=()=>setCurrentPage((prev)=>Math.max(prev-1,1))
  const handleNext=()=>setCurrentPage((prev)=>Math.min(prev+1,lastPage))
  return (
    <div className="flex gap-4 items-center">
      <div>
        <p>{total === 0 ? 0 : start} - {end} of {total}</p>
      </div>
      <div className="border border-gray-200 w-53.25 h-10 flex items-center justify-between">
        <Button variant="icon" size="icon-lg" disabled={currentPage===1} onClick={()=>handlePrev()}>
          <ChevronLeft size={18} className=" text-gray-400" />
        </Button>
        <span> Page {currentPage} of {lastPage}</span>  
        <Button variant="icon" size="icon-lg" disabled={currentPage===lastPage} onClick={()=>{handleNext()}}>
          <ChevronRight  size={18} className=" text-gray-400"/>
        </Button>
      </div>
    </div> 
  )
}
