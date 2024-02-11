import user from "../../entities/Users"
import { where } from "sequelize";


export async function create_users({ username, password }: { username: string, password: string }) {
    const users = await user.create({
        username: username,
        password: password,
    });
    return users.dataValues
}

export async function fetch_users() {
    const users = await user.findAll();
    return users.map((user) => {
        if (user.dataValues.deleted === 1) {
            return undefined;
        }
        delete user.dataValues.password
        delete user.dataValues.deleted
        return user;
    })
}

export async function findUserByUsername(username: string) {
    const foundUser = await user.findOne({
        where: {
            username: username
        }
    })
    return foundUser?.dataValues
}