type TLearningItem={
    icon?:React.ReactNode;
    title?:string;
    text?:string;
}

export default function LearningItem({icon,title,text}:TLearningItem) {
  return (
    <div className="flex flex-col items-center sm:items-start  gap-5  sm:flex-row ">
        <span className="border-2 border-blue-600 p-px text-blue-600">{icon}</span>
        <div className=" mb-9">
            <h2 className="text-blue-600 text-xl font-semibold ">{title}</h2>
            <p className="text-gray-700 text-base font-normal">{text}</p>
        </div>
    </div>
  )
}
