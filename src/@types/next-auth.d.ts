import NextAuth from "next-auth"
import { AdapterUser } from "next-auth/adapters"

declare module "next-auth" {
    interface Session {
        user?: {
            username?: string;
        };
        token: JWT
    }
    interface AdapterUser {
        username: string;
    }
    interface User {
        username: string;
    }
}
declare module "next-auth/jwt" {
    interface JWT {
        username: string;
        user: User | AdapterUser
        iat: number;
        exp: number;
        jti: string
    }
}