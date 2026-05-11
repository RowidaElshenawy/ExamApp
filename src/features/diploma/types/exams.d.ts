import { IDocumentFields } from "@/shared/types/api";

export interface IExams extends IDocumentFields{
        id:string;
        title: string;
        description: string;
        image: string;
        duration: number;
        questionsCount: number;
        diplomaId:number;
        "diploma": {
          id: string;
          title: string;
        }
}
export interface IExamItemProps{
    exam:IExams;
    key:string;
}
export interface IExamsListProps{
  setDiplomaTitle:(diplomaTitle:string)=>void
}