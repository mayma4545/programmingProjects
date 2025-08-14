const { DataTypes } = require("sequelize");
const { db } = require("./database");

const salesDB = db.define("sales", {
    id:{
        type:DataTypes.INTEGER,
        autoIncrement:true,
        primaryKey:true
    },
    salesId:{
        type:DataTypes.INTEGER,
        allowNull:true
    },
    productId:{
        type:DataTypes.STRING,
        allowNull:true
    },
    salesQuantity:{
        type:DataTypes.STRING,
        allowNull:true
    },
    salesDate:{
        type:DataTypes.STRING,
        allowNull:true
    },
    salesPrice:{
        type:DataTypes.STRING,
        allowNull:true
    },
    customerId:{
        type:DataTypes.STRING,
        allowNull:true
    },
    totalSaleValue:{
        type:DataTypes.STRING,
        allowNull:true
    },
    vatAmount:{
        type:DataTypes.STRING,
        allowNull:true
    },
    taxAmount:{
        type:DataTypes.STRING,
        allowNull:true
    },
    employeeId:{
        type:DataTypes.STRING,
        allowNull:true
    },
    paymentMethod:{
        type:DataTypes.STRING,
        allowNull:true
    },
    discountAmount:{
        type:DataTypes.STRING,
        allowNull:true
    },
    netSaleValue:{
        type:DataTypes.STRING,
        allowNull:true
    },
})

salesDB.sync({force:false})
    .then(()=> console.log("salesDB is Ready!"))
    .catch(err => console.log(`Error on salesDB ${err}`))

module.exports = salesDB