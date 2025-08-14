const {DataTypes, Sequelize} = require('sequelize')
const { logger } = require('sequelize/lib/utils/logger')
const HOST = 'localhost'
const USER = 'root'
const PASSWORD = ''
const PORT = 3306
const DATABASE = 'inventory'
const db = new Sequelize(DATABASE, USER, PASSWORD,{
    host:HOST,
    dialect: 'mysql',
    logging:false
},
)

module.exports = {db}

