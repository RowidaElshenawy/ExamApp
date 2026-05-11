import { BookOpenCheck, Brain, FolderCode, RectangleEllipsis } from "lucide-react";
import LearningItem from "./learning-item";

export default function Learning() {
  return (
    <section className="bg-baby-blue basis-1/2 flex justify-center py-10  ">
      <div className="flex flex-col basis-3/4 w-full max-w-119 ">     
        <h1 className=" basis-1/4 flex pb-6 xl:pb-0">
          <span className="flex items-center gap-1 text-blue-600 text-xl"><FolderCode size={25} />Exam App</span>
        </h1>     
        <div className="basis-1/2 ">     
          <h2 className="text-gray-800 text-xl sm:text-3xl font-bold pb-14 font-inter">Empower your learning journey with our smart exam platform</h2>
          <LearningItem title="Tailored Diplomas" icon={<Brain />} text="Choose from specialized tracks like Frontend , Backend , and Mobile Development."/>
          <LearningItem  title="Focuced Exams" icon={<BookOpenCheck />} text="Access topic-specific tests including HTML , CSS ,JavaScript ,and more."/>
          <LearningItem  title="Smart Multi-Step Forms" icon={<RectangleEllipsis />} text="Choose form specialized tracks like Frontend ,Backend ,and Mobile Development."/>
        </div>
      </div>
    </section>
  )
}
