import { decode } from "next-auth/jwt";
import { cookies } from "next/headers";

export default async function getNextAuthToken(){
    const cookiesStore= await cookies();
    const token =cookiesStore.get(process.env.NEXT_AUTH_SESSION_COOKIE!)?.value;
    try{
        const jwt= await decode({token,secret:process.env.AUTH_SECRET!});
        return jwt
    }catch(error){
        return null
    }
}