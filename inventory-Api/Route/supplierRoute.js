const express = require("express")
const supplierDB = require("../model/supplierDB")

const supplierRoute = express.Router()

supplierRoute.route("/")
    .get(async(req,res)=>{
        try {
            const data = await supplierDB.findAll()
            console.log(`GET request on /supplier`)
            res.json(data)
        } catch (error) {
            res.json({error:true, msg:`Server Error: ${error}`})
        }
    })
    .post(async(req,res)=>{
        try {
            const data = await supplierDB.create(req.body)
                res.json({error:false, msg:'user saved'})
        } catch (w) {
            console.log("Error on Supplier route: "+w)
            res.json({error: true, msg: `error on: ${w}`})
        }      
    })
    supplierRoute.route("/delete")
        .post(async(req,res)=>{
            try{
                console.log(req.body)
            await supplierDB.destroy({
                where:{id:req.body.id}
            })
            res.json({error:false, msg:"success"})
        }catch(e){
            res.json({error:true, msg: `error on: ${e}`})
        }
        })
supplierRoute.route("/update")
        .post(async(req,res)=>{
            try {
                const {id, name, address, telephone} = req.body
                console.log(req.body)
                const resp = await supplierDB.update({name, address,telephone}, {where:{id:id}})
                console.log("POST request on ")
                res.json({msg:"yes"})
            } catch (err) {
              console.log(err)  
              res.json({error:`${err}`})
            }
        })
module.exports = supplierRoute