import {
  Field,
  FieldDescription,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/shared/components/ui/field"
import { RadioGroup, RadioGroupItem } from "@/shared/components/ui/radio-group"
import { Answers, RadioGroupFieldsetProps } from "../types/exam"

export function RadioGroupFieldset({currentQuestion,answers,setAnswers,mode,selectedAnswer,correctAnswer,questionText}:RadioGroupFieldsetProps) {
    const filteredAnswers=selectedAnswer?[
      correctAnswer,
      selectedAnswer
    ]:[correctAnswer]
    if(mode==="result"){
      console.log(correctAnswer,"ca",selectedAnswer,"sa", filteredAnswers,"fa")
    }
    
    const options=mode==="result"? filteredAnswers:currentQuestion?.answers
    console.log(options,"options")
    const handleAnswer=(value:string)=>{
      if(mode==="result" || !currentQuestion || !setAnswers) return
        setAnswers((prev:Answers)=>{
           const filtered= prev.filter((a)=> a.questionId !== currentQuestion.id)
           return[
            ...filtered,{
                questionId:currentQuestion.id,
                answerId:value,
            }
           ]
        })
    }
  return (
    <FieldSet className="w-full "> 
      {/* <FieldLegend variant="label">Subscription Plan</FieldLegend> */}
      <FieldDescription className="pt-6 font-semibold text-2xl text-blue-600 ">
        {mode==="result" ?questionText :currentQuestion?.text}
      </FieldDescription>
      <RadioGroup disabled={mode==="result"} value={mode=== "result"  ? selectedAnswer?.id :answers?.find(a=>a.questionId === currentQuestion?.id)?.answerId}  onValueChange={handleAnswer}  className="gap-2.5">
        {options?.map((answer)=>{
          const isCorrect=answer?.id===correctAnswer?.id;
          const isSelected=answer?.id===selectedAnswer?.id;
          return(
            <Field key={answer?.id} orientation="horizontal" className={`p-4  ${mode==="questions" ? " bg-gray-50 hover:bg-gray-100 trasition-all duration-200" :isCorrect?" bg-emerald-50" :isSelected? "bg-red-50":""}`}>
                <RadioGroupItem isCorrect={isCorrect} isSelected={isSelected} value={answer?.id??""} id={answer?.id} className={`${isCorrect?"border-emerald-600":isSelected?"border-red-600":""}`}/>
                <FieldLabel htmlFor={answer?.id} className="font-normal texty-gray-800 text-sm">
                    {answer?.text}
                </FieldLabel>
            </Field>)
})}
      </RadioGroup>
    </FieldSet>
  )
}
