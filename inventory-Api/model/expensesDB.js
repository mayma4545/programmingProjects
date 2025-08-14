
const { DataTypes } = require("sequelize");
const { db } = require("./database");
const expensesDB = db.define("expenses",{
    id:{
        type:DataTypes.INTEGER,
        primaryKey:true,
        autoIncrement:true
    },
    expenseDate:{
        type:DataTypes.STRING,
        allowNull:false
    },
    category:{
        type:DataTypes.STRING,
        allowNull:false
    },
    paymentMethod:{
        type:DataTypes.STRING,
        allowNull:false
    },
    vendor:{
        type:DataTypes.STRING,
        allowNull:false
    },
    description:{
        type:DataTypes.STRING,
        allowNull:false
    },
    receiptImage:{
        type:DataTypes.STRING,
        allowNull:false
    },
    amount:{
        type:DataTypes.STRING,
        allowNull:false
    }
})

expensesDB.sync({force:false})
    .then(()=>console.log("expenseDB is Ready!"))
    .catch(err=>console.log("Server Error on exoenseDB"))

module.exports = expensesDB