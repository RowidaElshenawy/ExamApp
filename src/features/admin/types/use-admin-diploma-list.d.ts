import { TSortOrder,TSortBy,TImmutable } from "./admin-filter";

export type UseAdminDiplomaListProps={
    page:number;
    limit:number;
    search?:string;
    sortBy?:TSortBy;
    sortOrder?:TSortOrder;
    immutable?:TImmutable;
}