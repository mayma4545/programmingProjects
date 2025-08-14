const express = require("express")
const startRoutes = express.Router()                          

startRoutes.route("/")
    .get((req,res)=>{
        res.render("start")
    })

module.exports = startRoutes