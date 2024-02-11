import { fetch_users, create_users } from "../../../../services/database/dbService"
import { NextApiRequest, NextApiResponse } from "next";
import { getServerSession } from "next-auth/next"
import { authOptions } from "@/app/api/auth/[...nextauth]/route"
import { cookies, headers } from 'next/headers';

const handler = async (request: NextApiRequest, response: NextApiResponse) => {

    const res = { getHeader() { }, setCookie() { }, setHeader() { } };

    // @ts-ignore
    // const session = await getServerSession(request, res, authOptions);
    // if (session) {
    //     console.log(session)
    //     return new Response("you are signed in", {
    //         status: 200
    //     })
    // } else {
    //     return new Response("", {
    //         status: 401
    //     })
    // }




    try {
        const created_user = await fetch_users()
        return new Response(JSON.stringify(created_user), {
            status: 200,
        })
        // return Response.json(created_user)

    } catch (e) {
        console.log(e)
        // response.status(400).json("gg")

    }
}


export { handler as GET }
