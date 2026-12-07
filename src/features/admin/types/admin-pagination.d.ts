export type AdminPaginationProps={
    currentPage:number;
    lastPage:number;
    setCurrentPage:React.Dispatch<React.SetStateAction<number>>;
    total:number;
    start:number;
    end:number;
}