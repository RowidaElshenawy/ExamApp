import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

export default function useExamTime(){
    const paramsResult=useParams()
    const examId=paramsResult.examId
    //Time
    const [startAt,setStartAt]=useState(localStorage.getItem(`examStartTime-${examId}`));
    const duration=Number(localStorage.getItem(`examTime-${examId}`));
    // console.log(startAt,duration,"jjjjjjjjjjjjj")
    //Function
    const getTimeLeft=()=>{
        const start =new Date(startAt!).getTime();
        const now=Date.now();
        const defTime=now -start;
        const durationInMs=duration*60*1000;
        const remaining=durationInMs-defTime;
        // console.log(start,now,defTime,durationInMs,remaining)
        if(remaining>0){
            return remaining
        }else{
            return 0
        }
    }
    const[timeLeft,setTimeLeft]=useState(getTimeLeft())
    const totalTime = duration  * 1000 * 60;
    const min=Math.floor(timeLeft/1000/60).toString().padStart(2,"0")
    const sec=Math.floor((timeLeft/1000)%60)
    const percentage = (timeLeft /totalTime ) * 100;
    const resetTime=()=>{
         const newStart = new Date().toISOString();
        localStorage.setItem(`examStartTime-${examId}`, newStart);
        setStartAt(newStart);
    }
    useEffect(()=>{
        const interval=setInterval(()=>{
            setTimeLeft(getTimeLeft())
        },1000)
        return ()=> clearInterval(interval)
    },[examId,startAt])
    return{min,sec,percentage,timeLeft,startAt,resetTime}
}