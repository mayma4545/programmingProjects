const express = require("express")
const registerRoute = express.Router()
const userDB = require("../model/userDB")


const checkDB = async(req,res,next)=>{
    if(req.body.length <  3) return res.send("fill all fields")
    const isTrue = await userDB.findAll({where: { name: req.body.name, username: req.body.username, password: req.body.password}})
    if(isTrue.length > 0) return res.send("user already exist")
    next()
}

registerRoute.route("/")
    .get((req,res)=> res.render("register"))
    .post(checkDB, async (req,res)=>{
        await userDB.create({name: req.body.name, username: req.body.username, password: req.body.password})
        res.redirect("/home")

    })

module.exports = registerRoute