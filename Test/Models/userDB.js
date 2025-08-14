const db = require("../Models/db")
const { DataTypes } = require("sequelize")

const userDB = db.define("user", {
    name:{
        type: DataTypes.STRING,
        allowNull: false
    },
    username:{
        type:DataTypes.STRING,
        allowNull:false
    },
    password:{
        type:DataTypes.STRING,
        allowNull:false
    }
})

module.exports = userDB;