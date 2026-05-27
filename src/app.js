require('dotenv').config();

const express = require('express');
const fs = require('fs');
const path = require('path');
const cors = require('cors');

const app = express();

// =========================
// SWAGGER CONFIG
// =========================
const {
  swaggerUi,
  swaggerSpec
} = require('./docs/swagger');

// =========================
// ROUTES IMPORT
// =========================
const authRegisterRoutes = require('./routes/authRegisterRoutes');
const authLoginRoutes = require('./routes/authLoginRoutes');
const profileRoutes = require('./routes/profileRoutes');
const profileEditRoutes = require('./routes/profileEditRoutes');
const profileImageEditRoutes = require('./routes/profileImageEditRoutes');

const getProductAllRoutes = require('./routes/getProductAllRoutes');

const getBalanceRoutes = require('./routes/getBalanceRoutes');
const topupBalanceRoutes = require('./routes/topupBalanceRoutes');
const transactionRoutes = require('./routes/transactionRoutes');
const historyRoutes = require('./routes/historyRoutes');

// =========================
// CREATE FOLDER UPLOAD
// =========================
const uploadPath = path.join(__dirname, 'uploads/profile');
if (!fs.existsSync(uploadPath)) {
  fs.mkdirSync(uploadPath, {
    recursive: true
  });
}

// =========================
// MIDDLEWARE CONFIG (DIPERBAIKI)
// =========================
// Mengonfigurasi CORS secara penuh agar Swagger UI Cloud diizinkan melakukan FETCH ke API
app.use(cors({
  origin: '*', 
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'Accept', 'X-Requested-With'],
  credentials: true
}));

app.use(express.json());
app.use(express.urlencoded({
  extended: true
}));

// =========================
// STATIC FILE
// =========================
app.use(
  '/uploads',
  express.static(path.join(__dirname, 'uploads'))
);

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
);

// =========================
// API ROUTES WITH /api PREFIX
// =========================

// USER MODULE
app.use('/api', authRegisterRoutes);
app.use('/api', authLoginRoutes);
app.use('/api', profileRoutes);
app.use('/api', profileEditRoutes);
app.use('/api', profileImageEditRoutes);

// PRODUK MODULE
app.use('/api', getProductAllRoutes);

// TRANSACTION MODULE
app.use('/api', getBalanceRoutes);
app.use('/api', topupBalanceRoutes);
app.use('/api', transactionRoutes);
app.use('/api', historyRoutes);

// =========================
// ROOT ENDPOINT
// =========================
app.get('/', (req, res) => {
  return res.status(200).json({
    status: 0,
    message: 'API Running Successfully'
  });
});

// =========================
// HEALTH CHECK
// =========================
app.get('/health', (req, res) => {
  return res.status(200).json({
    status: 'OK'
  });
});

// =========================
// 404 HANDLER (CORS HANDLING FOR OPTIONS)
// =========================
app.use((req, res) => {
  return res.status(404).json({
    status: 404,
    message: 'Endpoint tidak ditemukan'
  });
});

// =========================
// GLOBAL ERROR HANDLER
// =========================
app.use((err, req, res, next) => {
  console.error(err);
  return res.status(500).json({
    status: 500,
    message: 'Internal server error'
  });
});

// =========================
// SERVER CONFIGURATION
// =========================
const PORT = process.env.PORT || 3000;

// Menghapus binding '0.0.0.0' eksplisit di app.listen agar fleksibel mematuhi proxy internal Railway
app.listen(PORT, () => {
  console.log(` Server berjalan dengan aman pada port: ${PORT}`);
});