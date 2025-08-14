const {db} = require('../model/database')
const {Sequelize, DataTypes} = require("sequelize")
const path = require('path')
const multer = require('multer')

const supplierDB = db.define("supplier",{
    id:{
        type: DataTypes.INTEGER,
        autoIncrement:true,
        primaryKey:true
    },
    name:{
        type:DataTypes.STRING,
        allowNull:false
    },
    telephone:{
        type:DataTypes.STRING,
        allowNull:false
    },
    address:{
        type:DataTypes.STRING,
        allowNull:false
    },
   /* category:{
        type:DataTypes.STRING,
        allowNull:false
    },*/
})

supplierDB.sync({force:false})
    .then(()=> console.log("supplierDB is Ready!"))
    .catch(err=> console.log("Server Error on SupplierDb :"+err))

module.exports = supplierDB