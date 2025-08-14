const express = require("express");
const { db } = require("./model/database");
const userDB = require("./model/userDB");
const app = express()
const PORT = 6000

app.use(express.json())

app.get("/", (req,res)=>{
    res.json({"message": "jasper hi"})
})
app.use('/user',require('./Route/userRoute'))
app.use('/product',require('./Route/productRoute'))
app.use('/category',require('./Route/categoryRoute'))
app.use('/supplier',require('./Route/supplierRoute'))
app.use('/expenses',require('./Route/expenseRoute'))
app.use('/purchase',require('./Route/purchaseRoute'))
app.use('/sales',require('./Route/salesRoute'))
app.use('/report',require('./Route/reportRoute'))

app.listen(PORT, (ERROR)=> console.log("Server started(listening to "+PORT))