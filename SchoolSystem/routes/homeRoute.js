const express = require("express")
const { home } = require("nodemon/lib/utils")
const homeRoute = express.Router()
const { getHome } = require("../controllers/homeController.js")

homeRoute.route("/")
    .get(getHome)

module.exports = homeRoute