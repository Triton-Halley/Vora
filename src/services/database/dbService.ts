import user from "../../entities/Users"
import {where} from "sequelize";


export async function create_users({username, password}: { username: string, password: string }) {
    const users = await user.create({
        username: username,
        password: password,
    });
    return users.dataValues
}

export async function fetch_users() {
    return await user.findAll();
}

export async function findUserByUsername(username: string) {
    const foundUser =  await user.findOne({
        where: {
            username: username
        }
    })
    return foundUser?.dataValues
}