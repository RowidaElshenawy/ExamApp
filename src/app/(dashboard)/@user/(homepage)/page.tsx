'use client'
import Heading from "@/app/(dashboard)/_components/heading";
import {  GraduationCap } from "lucide-react";
import DiplomaList from "@/features/diploma/components/diploma-list";


export default function HomePage() {
  return (
    <div>
      <Heading icon={<GraduationCap size={45} />} title="Diplomas"/>
      {/* Diplomas */}
      <DiplomaList/>
    </div>
  );
}
