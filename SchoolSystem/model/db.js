const seq = require("sequelize")


const db = new seq.Sequelize("school-system","root", "",{
    host:"localhost",
    dialect: "mysql",
    logging: false
})
module.exports = db



