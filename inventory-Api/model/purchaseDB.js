const { DataTypes } = require("sequelize");
const { db } = require("./database");

const purchaseDB = db.define("purchase", {
    id:{
        type:DataTypes.INTEGER,
        primaryKey:true,
        autoIncrement:true
    },
    supplier:{
        type:DataTypes.STRING,
        allowNull:false
    },
    purchaseDate:{
        type:DataTypes.STRING,
        allowNull:false
    },
    product:{
        type:DataTypes.STRING,
        allowNull:false
    },
    quantity:{
        type:DataTypes.STRING,
        allowNull:false
    },
    unitPrice:{
        type:DataTypes.STRING,
        allowNull:false
    },
    subTotal:{
        type:DataTypes.STRING,
        allowNull:false
    },
    taxRate:{
        type:DataTypes.STRING,
        allowNull:false
    },
    taxAmount:{
        type:DataTypes.STRING,
        allowNull:false
    },
    totalPrice:{
        type:DataTypes.STRING,
        allowNull:false
    },
    remarks:{
        type:DataTypes.STRING,
        allowNull:false
    },
})

purchaseDB.sync({force:false})
    .then(()=> console.log("PurchaseDB is Ready!"))
    .catch(err=> console.log("Server Error : "+err))

module.exports = purchaseDB