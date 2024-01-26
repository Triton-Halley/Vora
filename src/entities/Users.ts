import {Sequelize , DataTypes , Model} from "sequelize";
import connection from "../services/database/Connection";
const init_users = (sequelize:Sequelize)=>{
    class users extends Model {}
    users.init({
        id:{
            type:DataTypes.INTEGER,
            allowNull:false,
            primaryKey:true,
            autoIncrement:true
        },
        username:{
            type:DataTypes.STRING,
            allowNull: false,
        },
        password:{
            type:DataTypes.STRING,
            allowNull:false
        }
    },{sequelize,modelName:"users"  ,timestamps:false})
    return users;
}

export default init_users(connection)