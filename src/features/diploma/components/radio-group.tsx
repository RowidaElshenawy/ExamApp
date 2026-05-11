import {
  Field,
  FieldDescription,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/shared/components/ui/field"
import { RadioGroup, RadioGroupItem } from "@/shared/components/ui/radio-group"
import { RadioGroupFieldsetProps } from "../types/exam"

export function RadioGroupFieldset({currentQuestion,answers,setAnswers}:RadioGroupFieldsetProps) {
    console.log(currentQuestion,"cq")
    const handleAnswer=(value:string)=>{
        setAnswers((prev)=>{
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
        {currentQuestion?.text}
      </FieldDescription>
      <RadioGroup value={answers.find(a=>a.questionId === currentQuestion.id)?.answerId}  onValueChange={handleAnswer}  className="gap-2.5">
        {currentQuestion?.answers.map((answer)=>
            <Field key={answer.id} orientation="horizontal" className=" p-4 bg-gray-50  hover:bg-gray-100 trasition-all duration-200">
                <RadioGroupItem value={answer.id} id={answer.id} />
                <FieldLabel htmlFor={answer.id} className="font-normal texty-gray-800 text-sm">
                    {answer?.text}
                </FieldLabel>
            </Field>
        )}
      </RadioGroup>
    </FieldSet>
  )
}
