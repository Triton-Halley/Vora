import {NextApiRequest, NextApiResponse} from "next";
import {fetch_users, create_users} from "../../../../services/database/dbService"
import {hashString} from "@/services/security/hashing";

const handler = async (request: Request) => {
    const {username, password} = await request.json() as { username: string, password: string };

    if (username && username.trim().length === 0 || password && password.trim().length === 0) {
        return new Response("username or password is empty", {
            status: 400
        })
    }
    try{
        const hashed_pass = hashString(password)
        const r = await create_users({username, password: hashed_pass});
        return Response.json(r)
    }catch (e){
        // @ts-ignore
        return new Response (e.message, {
            status:500
        })
    }
}


export {handler as POST}
