import NextAuth, { AuthOptions, NextAuthOptions, RequestInternal, Session, User } from "next-auth"
import CredentialsProvider from "next-auth/providers/credentials"
import { comapre, hashString } from "@/services/security/hashing";
import { findUserByUsername } from "@/services/database/dbService";

const authOptions: NextAuthOptions = NextAuth({
    providers: [
        CredentialsProvider({
            type: "credentials",
            id: "credentials",
            name: "credentials",
            credentials: {
                username: { label: "username", type: "text", },
                password: { label: "password", type: "password" }
            },
            //@ts-ignore
            async authorize(credentials, req) {
                if (credentials) {
                    if (credentials.password.trim().length === 0 || credentials.username.trim().length === 0) {
                        throw new Error("username and password is empty");

                    }
                    const user = await findUserByUsername(credentials.username);
                    if (user) {
                        if (comapre(credentials.password, user.password)) {
                            return { username: user.username, password: credentials.password }
                        }
                        // wrong password
                        throw new Error("Wrong Password")
                    }
                    // no user found with this username
                    throw new Error("no user found with this username ");

                } else {
                    throw new Error("something is wrong")
                    // username and password is required
                }
            }
        })
    ],
    session: {
        strategy: "jwt",
        maxAge: 60 * 60,
    },
    jwt: {
        maxAge: 60 * 60
    },
    pages: {
        signIn: "/signin"
    },
    logger: {
        error(code, metadata) {
            console.error(code, metadata)
        },
        warn(code) {
            console.warn(code)
        },
        debug(code, metadata) {
            console.log(code, metadata)
        }
    }, callbacks: {
        async jwt({ token, user }) {
            if (user) {
                // token.username = user?.username
                token.user = { ...user };
            }
            return { ...token, user };
        },
        async session({ session, token, user }) {
            if (session.user) {
                session.user = token.user
            }
            // if (token?.user) {
            //     session.user = token.user
            //     sex
            // }
            session.token = token
            return { ...session, user };
        },
        async signIn({ credentials, user, profile, account, email }) {
            console.log("this is sign In callback", credentials)
            return true;
        }
    }
})
export { authOptions as POST, authOptions as GET, authOptions }
