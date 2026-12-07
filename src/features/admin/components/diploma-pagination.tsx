"use client"
import { Button } from '@/shared/components/ui/button';
import { AdminPagination } from './admin-pagination';
import { Plus } from 'lucide-react';
import { AdminPaginationProps } from '../types/admin-pagination';
export default function DiplomaPagination({currentPage,lastPage,setCurrentPage,total,start,end}:AdminPaginationProps){
    return(
        <div className="bg-white flex justify-between  py-1.5 px-6 -mx-6 ">
            <AdminPagination currentPage={currentPage} lastPage={lastPage} setCurrentPage={setCurrentPage} total={total} start={start} end={end}/>
            <Button variant="emerald"> <Plus size={18} className="text-white"/> Add New Diploma</Button>
        </div>
    )
}