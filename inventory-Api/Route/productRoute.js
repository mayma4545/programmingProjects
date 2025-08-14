const express = require("express")
const productDB = require("../model/productDB")
const purchaseRoute = require("./purchaseRoute")
const { where } = require("sequelize")
const productRoute = express.Router()

productRoute.route("/")
    .get(async(req,res)=>{
        try{
        const result = await productDB.findAll()
        console.log("Get [/product] ")
        res.json(result)
        }catch(e){
            console.log("GET product error: "+e)
        }

    })
    .post(async(req,res)=>{
        try {
            const data = await productDB.create(req.body)
            console.log("the body" +req.body)
                res.json({error:false, msg:'user saved'})
        } catch (w) {
            console.log("Error on user route: "+w)
            res.json({error: true, msg: `error on: ${w}`})
        }      
    })
    productRoute.route("/delete")
        .post(async(req,res)=>{
            try{
                console.log(req.body)
            await productDB.destroy({
                where:{id:req.body.id}
            })
            res.json({error:false, msg:"success"})
        }catch(e){
            res.json({error:true, msg: `error on: ${e}`})
        }
        })
productRoute.route("/update")
        .post(async(req,res)=>{
            try {
               const {id, name, barcode, price,category, stock, type,description, brand} = req.body
               console.log(req.body)
               await productDB.update({name,barcode, price, category, stock,type,description, brand},{where:{id:id}})
               console.log("POST request on /product/update")
               res.status(200).json({msg:`Success`})
            } catch (error) {
                res.json({error:true, msg: `Server Error: ${error}`})
            }
        })
        productRoute.route("/one")
    .get(async(req,res)=>{
        try{
        const result = await productDB.findAll({attributes:['name']})
        console.log("Get [/product/one] ")
        res.json(result)
        }catch(e){
            console.log("GET product error: "+e)
        }

    })
productRoute.route("/addStock")
    .post(async(req,res)=>{
        try {
            const {stock, id, price} = req.body
            console.log(req.body)
            const stocks = await productDB.findOne({where: {id:id}})
            console.log(stocks)
            const ADDED_STOCK = Number(stocks.dataValues.stock) + Number(stock)
            
            await productDB.update({price:price, stock: String(ADDED_STOCK)}, {where:{id:id }})

            res.json({"msg":"Data updated"})
        } catch (error) {
            console.log(`Erro on addStock: ${error}`)
            res.json({"errorMessage": `Erro on addStock: ${error}`})
        }
      
    })


    productRoute.route("/reduceStock")
    .post(async(req,res)=>{
        try {
            const {stock, id} = req.body
            console.log(req.body)
            const stocks = await productDB.findOne({where: {id:id}})
            console.log(stocks)
            const ADDED_STOCK = Number(stocks.dataValues.stock) - Number(stock)
            
            await productDB.update({ stock: String(ADDED_STOCK)}, {where:{id:id }})

            res.json({"msg":"Data updated"})
        } catch (error) {
            console.log(`Erro on addStock: ${error}`)
            res.json({"errorMessage": `Erro on addStock: ${error}`})
        }
      
    })

    module.exports = productRoute