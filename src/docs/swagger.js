const swaggerJsdoc = require('swagger-jsdoc')
const swaggerUi = require('swagger-ui-express')

const BASE_URL = process.env.BASE_URL

const options = {
  definition: {
    openapi: '3.0.0',

    info: {
      title: 'API Contract SIMS PPOB',
      version: '1.0.0',
      description: 'Documentation for Take Home Test API'
    },

    // ========================================================
    // TAMBAHKAN BAGIAN INI (MEMAKSA PROTOKOL HTTPS DI BROWSER)
    // ========================================================
    schemes: ['https', 'http'],

    servers: [
      {
        url: BASE_URL,
        description: 'API Server'
      }
    ],

    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT'
        }
      }
    },

    security: [
      {
        bearerAuth: []
      }
    ]
  },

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

const swaggerSpec = swaggerJsdoc(options)

module.exports = {
  swaggerUi,
  swaggerSpec
}