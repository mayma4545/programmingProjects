const express = require("express");
const userRoute = express.Router();
const { userHome } = require("../Controllers/userController")
const { loginUser } = require("../Controllers/loginController")

userRoute.route("/")
    .get(userHome)
userRoute.route("/login")
    .get(loginUser)
module.exports = userRoute;