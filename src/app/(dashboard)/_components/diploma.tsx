import { TDiploma } from "@/shared/lib/types/diploma"
import Link from "next/link";

type TDiplomaProps=TDiploma;
const Diploma = ({title,image,id}:TDiploma) => {
  return (
    <li key={id} className="basis-3/4 bg-amber-700">
        <Link href={`/${id}`}>
            <img src={image}/>
            <h2>{title}</h2>
        </Link>
    </li>
  )
}

export default Diploma
