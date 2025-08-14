const {Sequlize, DataTypes} = require("sequelize")
const {db} = require("../model/database")

const categoryDB = db.define("category",{
    id:{
        type:DataTypes.INTEGER,
        autoIncrement:true,
        primaryKey:true
    },
    name:{
        type: DataTypes.STRING,
        allowNull:false
    },
    description:{
        type:DataTypes.STRING,
        allowNull:false
    }
})

categoryDB.sync({force:false})
    .then(()=> console.log("CategoryDB is Ready!"))
    .catch((e)=> console.log("Server Error on Category Server:"+e))

module.exports = categoryDB