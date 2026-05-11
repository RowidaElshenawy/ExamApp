import { IDocumentFields } from "@/shared/types/api";

export interface IDiploma extends IDocumentFields{
    id:String;
    title:string;
    description:string;
    image:string|null;

}

export interface DiplomaItemProps{
    diploma:IDiploma;
}


 