import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/components/ui/select"
import { AdminSelectProps } from "../types/admin-filter"
export default function AdminSelect({list,value ,onChange}:AdminSelectProps){
    return(
         <Select  value={value} onValueChange={onChange}>
            <SelectTrigger id="form-country">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
                {list.map((item)=><SelectItem key={item.value} value={item.value}>{item.label}</SelectItem>)}
            </SelectContent>
        </Select>
    )
}