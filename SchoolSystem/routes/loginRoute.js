const express = require("express")
const loginRoute = express.Router()
const { getLogin, postLogin } = require("../controllers/loginController")

loginRoute.route("/")
    .get(getLogin)
    .post(postLogin)

module.exports = loginRoute