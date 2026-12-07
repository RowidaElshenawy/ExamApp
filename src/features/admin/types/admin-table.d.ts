import { IDiploma } from "@/features/diploma/types/diploma";

export type TAdminTableType = "diploma" | "exam" | "audio";
export type AdminTableProps={
    type: TAdminTableType;
    data: IDiploma[];
    onSort:(sortBy:TSortBy,sortOrder:TSortOrder)=>void
}