require("dotenv").config()
const express = require("express")
const app = express()
const cluster = require("cluster")
PORT = process.env.PORT || 9000
const mem = 4


app.use(express.urlencoded({extended: false }))
app.set("view engine", "ejs")
app.use(express.static("public"))

/* Routes */
app.get("/", (req, res)=>{
    res.render("index")
})

app.use("/login", require("./routes/loginRoute"))
app.use("/register", require("./routes/registerRoute"))
app.use("/home", require("./routes/homeRoute"))
app.listen(PORT, ()=>{
    console.log("Running at http://localhost:"+PORT+" process: "+ process.pid)
})

