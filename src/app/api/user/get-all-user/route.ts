import {fetch_users, create_users} from "../../../../services/database/dbService"
import {NextApiRequest, NextApiResponse} from "next";

const handler = async (request: NextApiRequest) => {
    try {
        const created_user = await fetch_users()
        return new Response(JSON.stringify(created_user), {
            status:200,
        })
        // return Response.json(created_user)

    } catch (e) {
        console.log(e)
        // response.status(400).json("gg")

    }
}


export {handler as GET}
