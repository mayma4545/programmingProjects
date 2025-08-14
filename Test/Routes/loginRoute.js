const express = require("express")
const { TokenExpiredError } = require("jsonwebtoken")
const loginRoute =express.Router()
const { loginUser } = require("../Controllers/loginController")

loginRoute.route("/")
    .get(loginUser)

module.exports = loginRoute