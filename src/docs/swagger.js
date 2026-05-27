const swaggerJsdoc = require('swagger-jsdoc')
const swaggerUi = require('swagger-ui-express')

// =========================
// AMBIL BASE URL DARI .ENV
// =========================
const BASE_URL = process.env.BASE_URL

// =========================
// SWAGGER CONFIG
// =========================
const options = {
  definition: {
    openapi: '3.0.0',

    info: {
      title: 'API Contract SIMS PPOB',
      version: '1.0.0',
      description: 'Documentation for Take Home Test API'
    },

    // =========================
    // SERVER URL
    // =========================
    servers: [
      {
        url: BASE_URL,
        description: 'API Server'
      }
    ],

    // =========================
    // JWT AUTH
    // =========================
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT'
        }
      }
    },

    // =========================
    // GLOBAL SECURITY
    // =========================
    security: [
      {
        bearerAuth: []
      }
    ]
  },

  // =========================
  // SWAGGER ROUTES
  // =========================
  apis: [
    './src/routes/authRegisterRoutes.js',
    './src/routes/authLoginRoutes.js',
    './src/routes/profileRoutes.js',
    './src/routes/profileEditRoutes.js',
    './src/routes/profileImageEditRoutes.js',
    './src/routes/getProductAllRoutes.js',
    './src/routes/getBalanceRoutes.js',
    './src/routes/topupBalanceRoutes.js',
    './src/routes/transactionRoutes.js',
    './src/routes/historyRoutes.js'
  ]
}

// =========================
// GENERATE SWAGGER
// =========================
const swaggerSpec = swaggerJsdoc(options)

module.exports = {
  swaggerUi,
  swaggerSpec
}