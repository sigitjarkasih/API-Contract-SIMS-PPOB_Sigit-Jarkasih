require('dotenv').config()

const express = require('express')
const fs = require('fs')
const path = require('path')

const app = express()

// =========================
// SWAGGER
// =========================
const {
  swaggerUi,
  swaggerSpec
} = require('./docs/swagger')

// =========================
// ROUTES
// =========================
const authRegisterRoutes =
  require('./routes/authRegisterRoutes')

const authLoginRoutes =
  require('./routes/authLoginRoutes')

const profileRoutes =
  require('./routes/profileRoutes')

const profileEditRoutes =
  require('./routes/profileEditRoutes')

const profileImageEditRoutes =
  require('./routes/profileImageEditRoutes')

const getProductAllRoutes =
  require('./routes/getProductAllRoutes')

const getBalanceRoutes =
  require('./routes/getBalanceRoutes')

const topupBalanceRoutes =
  require('./routes/topupBalanceRoutes')

const transactionRoutes =
  require('./routes/transactionRoutes')

const historyRoutes =
  require('./routes/historyRoutes')

// =========================
// CREATE FOLDER UPLOAD
// =========================
const uploadPath = path.join(
  __dirname,
  'uploads/profile'
)

if (!fs.existsSync(uploadPath)) {

  fs.mkdirSync(uploadPath, {
    recursive: true
  })

}

// =========================
// MIDDLEWARE
// =========================
app.use(express.json())

// =========================
// STATIC FILE
// =========================
app.use(
  '/uploads',
  express.static(
    path.join(__dirname, 'uploads')
  )
)

// =========================
// SWAGGER ROUTE
// =========================
app.use(
  '/api/v1/docs',
  swaggerUi.serve,
  swaggerUi.setup(swaggerSpec, {
    swaggerOptions: {
      operationsSorter: null
    }
  })
)

// =========================
// API ROUTES
// =========================
// User
app.use('/api', authRegisterRoutes)
app.use('/api', authLoginRoutes)
app.use('/api', profileRoutes)
app.use('/api', profileEditRoutes)
app.use('/api', profileImageEditRoutes)
// Produk
app.use('/api', getProductAllRoutes)
// Transaction
app.use('/api', getBalanceRoutes)
app.use('/api', topupBalanceRoutes)
app.use('/api', transactionRoutes)
app.use('/api', historyRoutes)

// =========================
// ROOT ENDPOINT
// =========================
app.get('/', (req, res) => {

  return res.status(200).json({
    status: 0,
    message: 'API Running'
  })

})

// =========================
// 404 HANDLER
// =========================
app.use((req, res) => {

  return res.status(404).json({
    status: 404,
    message: 'Endpoint tidak ditemukan'
  })

})

// =========================
// SERVER
// =========================
const PORT =
  process.env.PORT || 3000

app.listen(PORT, () => {

  console.log(
    `Server running on ${PORT}`
  )

})