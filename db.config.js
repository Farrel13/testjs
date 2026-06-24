const { sequelize } = require('sequelize')
const sequelize = new sequelize('login', 'root', '', {
    dialect: 'mysql',
    host: 'localhost'
})
module.exports = sequelize