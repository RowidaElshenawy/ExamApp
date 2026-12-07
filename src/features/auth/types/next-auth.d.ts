import NextAuth from "next-auth"
import { JWT } from "next-auth/jwt"
import { UserRole, User as UserType } from "./user";
import "next-auth"
declare module "next-auth" {
    interface User {
    user: UserType;
    token: string;
    }
    interface Session {
      user:UserType;
    }
}



declare module "next-auth/jwt" {
  interface JWT {
    user:UserType;
    token:string;
  }
}