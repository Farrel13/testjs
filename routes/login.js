const express = require('express')
const router = express.Router()
const LoginModel = require('../models/login')

router.get('/', async  (req, res) => {
    const login = await LoginModel.findAll()
    res.status (200).json({
        login,metadata: "test login endpoint"
    })
})

router.post('/checkin', async (req, res) =>{
    const { id } = req.body
    const login = await 
    LoginModel.create({
        users_Id,status: 'in'
    })
    res.status(200).json({
        data: login,
        metadata: "login berhasil"
    })
})
router.post('/checkout', async (req, res) =>{
    const { id } = req.body
    const login = await
    AbsensiModel.create({
        users_id: "checkout berhasil"
    })
})
module.exports = router