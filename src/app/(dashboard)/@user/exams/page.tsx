'use client'
import Heading from "@/app/(dashboard)/_components/heading";
import getExamsByDiplomaId from "@/features/diploma/apis/exams.api";
import ExamsList from "@/features/diploma/components/exams-list";
import { useQuery } from "@tanstack/react-query";
import { BookOpenCheck } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useState } from "react";

export default function ExamsByDiblomaIdPage() {
  const [diplomaTitle,setDiplomaTitle]=useState("")
  return (
    <>
      <Heading icon={<BookOpenCheck size={40} />} title={`${diplomaTitle} Exams`}/>
      {/* exams */}
      <ExamsList setDiplomaTitle={setDiplomaTitle}/>
    </>
  );
}
