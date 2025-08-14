const express = require("express")
const categoryDB = require("../model/categoryDB")
const { Json } = require("sequelize/lib/utils")
const { json } = require("sequelize")
 const categoryRoute = express.Router()

 categoryRoute.route("/")
    .get(async(req,res)=>{
        try {
           const result = await categoryDB.findAll()
           if(result.length > 0){
            res.json(result)
            return
           }else{
            res.json({msg:"No data on Cateogry"})
           }
        } catch (error) {
            console.log("Server error on Get Category: "+error)
            res.json({msg:`internal error: ${error}`})
        }
    })
    .post(async(req,res)=>{
        try {
            await categoryDB.create(req.body)
            res.status(200).json({msg:"Category Added!"})
        } catch (error) {
           console.log("Server error on POST Category: "+error) 
           res.json({msg:"Server Error"})
        }
    })
categoryRoute.route("/delete")
    .post(async(req,res)=>{
        try {
            await categoryDB.destroy({where:{id: req.body.id}})
            res.json({error:false, msg:"Category Deleted"})
        } catch (error) {
            res.json({error:true, msg:`Server Error: ${error}`})
        }
    })
    categoryRoute.route("/count")
        .get(async (req,res)=>{
            const data  = await categoryDB.count()
            
        })

module.exports = categoryRoute