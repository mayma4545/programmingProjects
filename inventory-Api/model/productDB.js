const { DataTypes } = require("sequelize");
const { db } = require("./database");

const productDB = db.define("products",{
    id:{
        type: DataTypes.INTEGER,
        autoIncrement:true,
        primaryKey:true
    },
    name:{
        type:DataTypes.STRING,
        allowNull:false
    },
    brand:{
        type:DataTypes.STRING,
        allowNull:false
    },
    barcode:{
        type:DataTypes.STRING,
        allowNull:false
    },
    description:{
        type:DataTypes.STRING,
        allowNull:false
    },
    price:{
        type:DataTypes.STRING,
        allowNull:false
    },
    category:{
        type:DataTypes.STRING,
        allowNull:false
    },
    stock:{
        type:DataTypes.STRING,
        allowNull:false
    },
    type:{
        type:DataTypes.STRING,
        allowNull:false
    },
    
})

productDB.sync({force:false})
    .then(()=>{
        console.log("ProductDB is Ready!")
    })
    .catch(err=>{
        console.log("Error on userDB: "+err)
        })
module.exports = productDB