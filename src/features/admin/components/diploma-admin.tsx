"use client"
import AdminTable from "@/features/admin/components/table"
import DiplomaPagination from "./diploma-pagination"
import { useState } from "react"
import { TImmutable ,TSortOrder,TSortBy, FilterValues} from "../types/admin-filter"
import AdminFilter from "./admin-filter"
import { useAdminDiplomaList } from "../hooks/use-admin-diploma-list";
export default function DiplomaAdmin(){
    //state
    const[currentPage,setCurrentPage]=useState<number>(1);
    const[search,setSearch]=useState<string>("");
    const [sortBy, setSortBy] = useState<TSortBy>("title");
    const [sortOrder, setSortOrder] = useState<TSortOrder>("asc");
    const [immutable, setImmutable] = useState<TImmutable>("null");
    const {data,isLoading,isError,error,isSuccess,} = useAdminDiplomaList({
        page: currentPage,
        limit: 12,
        search,
        sortBy,
        sortOrder,
        immutable,
    });
    const diplomas = data?.payload?.data ??[];
    const lastPage = data?.payload?.metadata?.totalPages ??1;
    const total = data?.payload?.metadata?.total ?? 0;
    const limit = 12;
    const start = (currentPage - 1) * limit + 1;
    const end = Math.min(currentPage * limit, total);
    console.log(data,"d")
    //Queries
    const handleApply=(filters:FilterValues)=>{
                setSearch(filters.search);
                setImmutable(filters.immutable);
                setCurrentPage(1);
            }
    return(
        <>
            <DiplomaPagination currentPage={currentPage} lastPage={lastPage} setCurrentPage={setCurrentPage} total={total} start={start} end={end}/>
            <AdminFilter onApply={handleApply}/>
            <AdminTable type="diploma" data={diplomas} onSort={(sortBy,sortOrder)=>{
                setSortBy(sortBy)
                setSortOrder(sortOrder)
                setCurrentPage(1)
            }}/>
        </>
    )
}