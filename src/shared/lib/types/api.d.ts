// declare type APIResponse<T>=SuccessfulResponse<T>|ErrorResponce;
// declare type SuccessfulResponse<T>={
//     status:boolean;
//     code:integer;
//     // message:string;
//     payload:PaginatedData<T>;
// }

// declare type ErrorResponce={
//     status:boolean;
//     code:integer;
//     message:string;
//     errors:{path:string;message:string}[]
// }

// declare type PaginatedData<T>={
//     [key:string]:T;
//     "metadata":{
//     "page": number;
//     "limit": number;
//     "total": number;
//     "totalPages": number;
//     }
// }

// export {APIResponse,SuccessfulResponse,ErrorResponce,PaginatedData}