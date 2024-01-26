import {Sequelize} from "sequelize";
import mysql2 from "mysql2"
const connection = new Sequelize("almahdi_database", "triton", "triton", {
    host: "localhost",
    dialect:"mysql",
    dialectModule:mysql2
})

export default connection

