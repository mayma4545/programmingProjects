const express = require("express")
const app = express()
const PORT = 8080

app.use(express.static("public"))
app.set("view engine", "ejs")


app.use("/", require("./routes/startRoutes"))

app.listen(PORT, ()=> console.log("Server Running at http://localhost:"+PORT))