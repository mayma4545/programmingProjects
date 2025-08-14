const express = require("express")

const purchaseDB = require("../model/purchaseDB")
const userDB = require("../model/userDB")
const salesDB = require("../model/salesDB")
const expenseDB = require("../model/expensesDB")
const categoryDB = require("../model/categoryDB")
const productDB = require("../model/productDB")
const supplierDB = require("../model/supplierDB")
const reportRoute = express.Router()

reportRoute.route("/counts")
    .get(async(req,res)=>{
        try {
            const product = await productDB.count()
            const purchase = await purchaseDB.count()
            const category = await categoryDB.count()
            const sales = await salesDB.count()
            const expense = await expenseDB.count()
            const user = await userDB.count()
            const supplier = await supplierDB.count()
            console.log("Counts Request: ")
            res.json({product, purchase, category, sales, expense, user, supplier})
        } catch (error) {
            console.log("Error occur on /counts "+error)
            res.json({error})
        }
    })

module.exports = reportRoute