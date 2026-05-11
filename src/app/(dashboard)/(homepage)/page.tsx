'use client'
import Heading from "@/app/(dashboard)/_components/heading";
import { useInfiniteQuery, useQuery} from "@tanstack/react-query";
import { ChevronDown, GraduationCap } from "lucide-react";
import InfiniteScroll from "react-infinite-scroll-component";
import Diploma from "../_components/diploma";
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
