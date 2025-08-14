const express = require("express");
const app = express();
const nodeCache = require("node-cache");
const PORT = process.env.PORT|| 8000;

app.set("view engine", "ejs")
app.use(express.static("public"))
app.get("/",(req,res)=>{
    res.status(200).json({"messsage":"hiiii"})  
})

/* Routes */
app.get("/getme", (req,res)=>{
    console.log("got request")
    res.json({"message": "hiiii"})
})
app.use("/login", require("./Routes/loginRoute"))
app.use("/user", require("./Routes/userRoute"))

app.listen(PORT,()=> console.log("Server running at http://localhost:"+PORT))