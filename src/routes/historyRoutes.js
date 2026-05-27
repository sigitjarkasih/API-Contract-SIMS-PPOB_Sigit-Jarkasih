const express = require('express')
const router = express.Router()

const historyController = require('../controllers/historyController')
const { verifyToken } = require('../middlewares/authMiddleware')

/**
 * @swagger
 * /transaction/history:
 *   get:
 *     summary: Get History Transaksi
 *     description: |
 *       API History Private (memerlukan Token untuk mengaksesnya)
 *
 *       Digunakan untuk mendapatkan informasi history transaksi
 *
 *       Ketentuan:
 *
 *       1. Service ini harus menggunakan Bearer Token JWT untuk mengaksesnya
 *       2. Tidak ada parameter email di query param URL ataupun request body
 *       3. Parameter user diambil dari payload JWT hasil login
 *       4. Parameter limit bersifat optional, jika tidak dikirim maka tampilkan semua data
 *       5. Data diurutkan dari yang paling baru berdasarkan created_on (DESC)
 *       6. Handling response sesuai dokumentasi
 *
 *     tags:
 *       - 3. Module Transaction
 *
 *     security:
 *       - bearerAuth: []
 *
 *     parameters:
 *       - in: query
 *         name: offset
 *         schema:
 *           type: integer
 *           example: 0
 *         required: false
 *         description: Offset data (default 0)
 *
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           example: 3
 *         required: false
 *         description: Limit data (optional)
 *
 *     responses:
 *       200:
 *         description: Get History Transaksi berhasil
 *         content:
 *           application/json:
 *             example:
 *               status: 0
 *               message: Get History Berhasil
 *               data:
 *                 offset: 0
 *                 limit: 3
 *                 records:
 *                   - invoice_number: INV-IAK-20260527-000003
 *                     transaction_type: PAYMENT
 *                     description: Voucher Game Mobile Legends 86 Diamond
 *                     total_amount: 21000
 *                     created_on: 2026-05-27T10:15:10.000Z
 *                   - invoice_number: INV-IAK-20260527-000002
 *                     transaction_type: PAYMENT
 *                     description: Pulsa Telkomsel 20K
 *                     total_amount: 20000
 *                     created_on: 2026-05-27T10:12:10.000Z
 *                   - invoice_number: INV-IAK-20260527-000001
 *                     transaction_type: TOPUP
 *                     description: Top Up Balance
 *                     total_amount: 100000
 *                     created_on: 2026-05-27T10:10:10.000Z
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

router.get(
  '/transaction/history',
  verifyToken,
  historyController.getHistory
)

module.exports = router