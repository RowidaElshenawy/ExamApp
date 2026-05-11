export interface ErrorResponce{
    status:false;
    message:string;
    code:number;
    errors?:ValidationError;
}
export interface SuccessResponce<T>{
    status:true;
    code:number;
    message:string;
    payload:T;
}
export type ApiResponce<T>=ErrorResponce|SuccessResponce<T>
export type ValidationError={
    path:string;
    messages?:string[];
    message?:string
}[]

export interface IDocumentFields{
    immutable:boolean;
    createdAt:string;
    updatedAt:string;
}
export interface IPaginatedResponse<T>{
    data:T[];
    metadata:{
        page:number;
        limit:number;
        total:number;
        totalPages:number;
    }
}