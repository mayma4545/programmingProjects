const { DataTypes } = require("sequelize");
const { db } = require("./database");

const userDB = db.define("users",{
    id:{
        type: DataTypes.INTEGER,
        autoIncrement:true,
        primaryKey:true
    },
    firstName:{
        type:DataTypes.STRING,
        allowNull:false
    },
    middleName:{
        type:DataTypes.STRING,
        allowNull:false
    },
    lastName:{
        type:DataTypes.STRING,
        allowNull:false
    },
    address:{
        type:DataTypes.STRING,
        allowNull:false
    },
    image:{
        type:DataTypes.STRING,
        allowNull:false
    },
    username:{
        type:DataTypes.STRING,
        allowNull:false
    },
    password:{
        type:DataTypes.STRING,
        allowNull:false
    },
    gender:{
        type:DataTypes.STRING,
        allowNull:false
    },
    priv:{
        type:DataTypes.STRING,
        allowNull:true
    },
    
})

userDB.sync({force:false})
    .then(()=>{
        console.log("userDB is Ready")
    })
    .catch(err=>{
        console.log("Error on userDB: "+err)
        })
module.exports = userDB