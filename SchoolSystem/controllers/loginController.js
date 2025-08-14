const userDB = require("../model/userDB")

const getLogin = (req,res)=>{
    res.render("login")
}
const postLogin = async(req,res) =>{
    const { username, password } = req.body
    if(!username || !password) return res.render("hoy", {"isField": true})
    try{
        const result = await userDB.findAll({where: {username, password}})
        if(result.length <1) return res.render("login.",{"notLogin":true})
        res.redirect("/home")
    }catch(e){
        console.log(e)
        res.render("login", {"error": true, ...e})
    }
}

module.exports = {
    getLogin,
    postLogin
}