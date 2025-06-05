
const express = require('express')
const cors = require('cors')
const admin = require('firebase-admin')
const routes = require('./routes')
const app = express()

const serviceAccount = require('./firebase-admin.json')
admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
})

app.use(cors())
app.use(express.json())
app.use('/api', routes)

const PORT = process.env.PORT || 3000
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`)
})
