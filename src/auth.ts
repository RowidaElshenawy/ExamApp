import { NextAuthOptions } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { login } from "./features/auth/apis/auth.api";
import { loginSchema } from "./features/auth/schemas/login.schema";
import { UserRole } from "./features/auth/types/user";

export const authOptions:NextAuthOptions={
    pages:{
        signIn:"/login",
        error:"/login"
    },
    providers:[
        Credentials({ 
            name:"credentials",
            credentials:{
                username:{},
                password:{}
            },
            authorize:async(credentials)=>{
                const result=loginSchema.safeParse({username:credentials?.username,password:credentials?.password});
                if(!result.success) throw new Error('Invalid username or password.')
                const payload=await login(result.data)
                if(!payload.status) throw new Error(payload.message)
                return{
                    id: payload.payload.user.id,
                    user:payload.payload.user,
                    token:payload.payload.token,
                    role: payload.payload.user.role 

            }
            }
        })
    ],
    callbacks:{
        jwt:({token,user,trigger,session})=>{
            if(user){
                token.user=user.user;
                token.token=user.token;
                token.role = user.user.role;
            }
            if(trigger==='update'&&session){
                token.user=session.user
            }
            return token
        },
        session:({session,token})=>{
            session.user=token.user;
            return session

        }

    }
}