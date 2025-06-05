
const express = require('express')
const verifyToken = require('./middleware')
const router = express.Router()

router.get('/dados', verifyToken, (req, res) => {
  res.json({ mensagem: `Olá, ${req.user.email}` })
})

module.exports = router
