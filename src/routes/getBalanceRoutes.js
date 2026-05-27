const express = require('express')
const router = express.Router()

const getBalanceController = require('../controllers/getBalanceController')
const { verifyToken } = require('../middlewares/authMiddleware')

/**
 * @swagger
 * /balance:
 *   get:
 *     summary: Get User Balance
 *     description: |
 *       Digunakan untuk mendapatkan informasi balance / saldo terakhir dari User
 *
 *       Ketentuan:
 *
 *       1. Service ini harus menggunakan Bearer Token JWT untuk mengaksesnya
 *       2. Tidak ada parameter email di query param URL ataupun request body
 *       3. Parameter user diambil dari payload JWT yang didapatkan dari hasil login
 *       4. Handling response sesuai dokumentasi response di bawah
 *
 *     tags:
 *       - 3. Module Transaction
 *
 *     security:
 *       - bearerAuth: []
 *
 *     responses:
 *       200:
 *         description: Success
 *         content:
 *           application/json:
 *             example:
 *               status: 0
 *               message: Get Balance Berhasil
 *               data:
 *                 balance: 150000
 *
 *       401:
 *         description: Unauthorized (Token tidak valid atau kadaluwarsa)
 *         content:
 *           application/json:
 *             example:
 *               status: 108
 *               message: Token tidak tidak valid atau kadaluwarsa
 *               data: null
 */

router.get(
  '/balance',
  verifyToken,
  getBalanceController.getBalance
)

module.exports = router