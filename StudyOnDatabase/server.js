const express = require("express")
const app = express()
const { getAll, addUser } = require("./db")

app.get("/", (req,res)=>{
   getAll()
   res.send("good")
})
app.get("/addUser",(req,res)=>{
    const {name, username, password } = req.query
    addUser(name,username,password)
    res.send("good")
})

app.listen(5000)
