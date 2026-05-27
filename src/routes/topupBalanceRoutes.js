const express = require('express')
const router = express.Router()

const { verifyToken } = require('../middlewares/authMiddleware')
const topupbalanceController = require('../controllers/topupbalanceController')

/**
 * @swagger
 * /topup:
 *   post:
 *     summary: Top Up Balance
 *     description: |
 *       Digunakan untuk melakukan top up balance / saldo User.
 *
 *       Ketentuan:
 *
 *       1. Service ini harus menggunakan Bearer Token JWT untuk mengaksesnya
 *       2. Tidak ada parameter email di query param URL ataupun request body
 *       3. Parameter user diambil dari payload JWT hasil login
 *       4. Setiap kali melakukan Top Up maka balance / saldo User otomatis bertambah
 *       5. Parameter top_up_amount hanya boleh angka dan tidak boleh lebih kecil dari 0
 *       6. Pada saat Top Up, transaction_type di database diset menjadi TOPUP
 *       7. Top Up hanya dapat dilakukan dengan nominal yang tersedia pada produk berikut:
 *
 *          1. TOP UP 10K   = 10000
 *          2. TOP UP 50K   = 50000
 *          3. TOP UP 100K  = 100000
 *          4. TOP UP 500K  = 500000
 *          5. TOP UP 1JT   = 1000000
 *
 *     tags:
 *       - 3. Module Transaction
 *
 *     security:
 *       - bearerAuth: []
 *
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - top_up_amount
 *             properties:
 *               top_up_amount:
 *                 type: number
 *                 example: 50000
 *
 *     responses:
 *       200:
 *         description: Request Successfully
 *         content:
 *           application/json:
 *             example:
 *               status: 0
 *               message: Top Up Balance berhasil
 *               data:
 *                 balance: 50000
 *
 *       400:
 *         description: Bad Request
 *         content:
 *           application/json:
 *             example:
 *               status: 102
 *               message: Paramter amount hanya boleh angka dan tidak boleh lebih kecil dari 0
 *               data: null
 *
 *       401:
 *         description: Unauthorized
 *         content:
 *           application/json:
 *             example:
 *               status: 108
 *               message: Token tidak tidak valid atau kadaluwarsa
 *               data: null
 */
router.post('/topup', verifyToken, topupbalanceController.topUp)

module.exports = router