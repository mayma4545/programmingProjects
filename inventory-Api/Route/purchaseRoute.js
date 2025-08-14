const express = require("express")
const purchaseDB = require('../model/purchaseDB')

const purchaseRoute = express.Router()

purchaseRoute.route("/")
    .get(async(req,res)=>{
        try {
            const data = await purchaseDB.findAll()
            console.log("GET request on /purchase")
            res.json(data)
        } catch (error) {
            console.log("Error on purchase Get "+error)
            res.json({msg:`Server Error: ${error}`})
        }
    })
    .post(async(req,res)=>{
        try {
            const {product, purchaseDate, quantity, remarks,
                subTotal,supplier, taxAmount, taxRate, totalPrice, unitPrice } = req.body
            await purchaseDB.create({product, purchaseDate,quantity, remarks, subTotal,supplier,taxAmount,taxRate, totalPrice, unitPrice})
            console.log(`${req.url} - ${req.method}`)
            res.json({msg:'Purchase Added Successfully!'})
        } catch (error) {
            console.log(`Error on Post Purchase - ${error}`)
            res.json(error)
        }
    })


    module.exports = purchaseRoute