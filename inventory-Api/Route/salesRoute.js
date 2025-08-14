const express = require('express');
const expenseDB = require('../model/salesDB');
const salesDB = require('../model/salesDB');
const salesRoute = express.Router();

salesRoute.route("/")
    .get(async(req,res)=>{
        try {
            const data = await salesDB.findAll()
        console.log(`${req.url} - ${req.method}`)
        res.json(data)
        } catch (error) {
            console.log(error)
            res.json(error)
        } 
    })
    .post(async (req,res)=>{
        try {
            const {salesId, productId, salesQuantity, salesDate,salesPrice, customerId, totalSaleValue, vatAmount,
                taxAmount, employeeId, paymentMethod, discountAmount, netSaleValue} = req.body
           await salesDB.create({salesId, productId, salesQuantity, salesDate,salesPrice, customerId, totalSaleValue, vatAmount,taxAmount, employeeId, paymentMethod, discountAmount, netSaleValue})
           console.log(`${req.url} - ${req.method}`)
           res.json({msg:"Sales Successfully Added!"})
        } catch (error) {
            console.log(error)
            res.json(error)
        }
    
    })

module.exports = salesRoute