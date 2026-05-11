import { Field, FieldLabel } from "@/shared/components/ui/field";
import { Progress } from "@/shared/components/ui/progress";
import { ProgressWithLabelProps } from "../types/exam";


export function ProgressWithLabel({progressNumber,totalQuestions,answered}:ProgressWithLabelProps) {
  return (
    <Field className="gap-0 w-full max-w-3xll py-2.6 pr-6 mr-6 border-r border-gray-20">
      <FieldLabel className="pb-1.5 " htmlFor="progress-upload ">
        <span className="text-gray-800 text-base font-normal">Upload progress</span>
        <span className="ml-auto text-gray-500 text-sm font-bold">Questions <span className="text-blue-600">{`${answered}`}</span> of {`${totalQuestions}`}</span>
      </FieldLabel>
      <Progress value={progressNumber} id="progress-upload" />
    </Field>
  )
}
