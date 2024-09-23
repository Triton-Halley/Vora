import { Sequelize, DataTypes, Model } from "sequelize";
import connection from "../services/database/Connection";

const init_users = (sequelize: Sequelize) => {
    class users extends Model { }
    users.init({
        id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            primaryKey: true,
            autoIncrement: true
        },
        username: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        password: {
            type: DataTypes.STRING,
            allowNull: false
        },
        role: {
            type: DataTypes.STRING,
            allowNull: false,
            values: ["admin"]
        },
        phone: {
            type: DataTypes.STRING,
            allowNull: true
        },
        email: {
            type: DataTypes.STRING,
            allowNull: false
        },
        status: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        deleted: {
            type: DataTypes.INTEGER,
            allowNull: false
        },


    }, { sequelize, modelName: "users", timestamps: false })
    return users;
}

export default init_users(connection)