const bcrypt = require('bcrypt')
const UsersModel = require('../models/users')

const passwordCheck = async (id, password) => {
    const userData = await UsersModel.findOne({ where: {id: id}})
    const compare = await bcrypt.compare(password, userData.password)
    return { compare, userData}
}
module.exports = passwordCheck