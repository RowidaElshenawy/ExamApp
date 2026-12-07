import { SlidersHorizontal,ChevronsDownUp ,Search } from "lucide-react";
import { Button } from "../../../shared/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/shared/components/ui/field"
import { Input } from "@/shared/components/ui/input"
import AdminSelect from "./admin-select";
import { useState } from "react"
import { AdminFilterProps, TImmutable, AdminSelectProps } from "../types/admin-filter";

export default function AdminFilter({onApply}:AdminFilterProps){
    const[filterList,setFilterList]=useState<boolean>(false)
    const [search, setSearch] = useState("");
    const [immutable, setImmutable] = useState<TImmutable>("null");
    const immutableList: AdminSelectProps["list"]=[
        { label: "None", value: "null" },
        { label: "Immutable", value: "true" },
        { label: "Mutable", value: "false" },
    ]
    const handleClear=()=>{
        setSearch("")
        setImmutable("null")
        onApply({ search: "", immutable: "null" });
    }
    const handleApply=()=>{
        onApply({ search, immutable });
    }
    const onSubmit=(e:React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        handleApply(); 
    }
    return(
    <div className="my-6">
        <div className="bg-blue-600 text-white flex justify-between items-center p-1.5">
            <span className="flex font-semibold text-base gap-2"><SlidersHorizontal size={20}/> Search & Filters</span>
            <Button variant="ghost" onClick={()=>setFilterList(!filterList)}><ChevronsDownUp size={14}/> Hide</Button>
        </div>
        {filterList&&
        <div className="p-4 flex flex-colum gap-1.5 bg-white">
            <form className="w-full"  onSubmit={onSubmit}>
                <FieldGroup className=" gap-1.5">
                    <Field className="relative">
                        <Input type="search" placeholder="Search by title"  value={search}  onChange={(e) => setSearch(e.target.value)}/>
                        <Search className="absolute top-1/2 -translate-y-1/2 right-3  text-gray-200 !w-5" size={16} />
                    </Field>
                    <Field className="w-sm">
                       <AdminSelect list={immutableList} value={immutable} onChange={setImmutable}/>
                    </Field>
                    <Field orientation="horizontal" className="ml-auto w-fit">
                        <Button type="button" variant="ghost" onClick={()=>handleClear()}>
                            Clear
                        </Button>
                        <Button type="submit" variant="icon" >Apply</Button>
                    </Field>
                </FieldGroup>
            </form>
        </div>}
    </div>
)}

