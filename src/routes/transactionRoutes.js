const express = require('express')
const router = express.Router()

const transactionController = require('../controllers/transactionController')
const { verifyToken } = require('../middlewares/authMiddleware')

/**
 * @swagger
 * /transaction:
 *   post:
 *     summary: Transaction Service (Payment)
 *     description: |
 *       API Transaction Private (memerlukan Token untuk mengaksesnya)
 *
 *       Digunakan untuk melakukan transaksi dari services PPOB
 *
 *       Ketentuan:
 *
 *       1. Service ini harus menggunakan Bearer Token JWT untuk mengaksesnya
 *       2. Tidak ada parameter email di query param URL ataupun request body
 *       3. Parameter user diambil dari payload JWT hasil login
 *       4. Setiap transaksi wajib cek saldo user mencukupi
 *       5. transaction_type diset menjadi PAYMENT
 *       6. invoice_number digenerate otomatis
 *       7. transaksi menggunakan product_sku sebagai identifier layanan
 *
 *       NOTE:
 *       1. product_sku adalah kode unik produk yang terdapat di tabel productsprepaid
 *       2. contoh product_sku untuk emoney: dana1
 *       3. contoh product_sku untuk pulsa: htelkomsel20000
 *       4. contoh product_sku untuk voucher game: mlbb86 / ff140
 *       4. nilai ini tidak diubah, hanya digunakan sebagai identifier produk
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
 *               - product_sku
 *             properties:
 *               product_sku:
 *                 type: string
 *                 example: htelkomsel20000
 *
 *     responses:
 *       200:
 *         description: Transaksi Berhasil
 *         content:
 *           application/json:
 *             example:
 *               status: 0
 *               message: Transaksi berhasil
 *               data:
 *                 invoice_number: INV-IAK-20260527-123456
 *                 service_code: htelkomsel20000
 *                 service_name: Pulsa Telkomsel 20K
 *                 transaction_type: PAYMENT
 *                 total_amount: 20000
 *                 created_on: 2026-05-27T10:10:10.000Z
 *
 *       400:
 *         description: Bad Request
 *         content:
 *           application/json:
 *             example:
 *               status: 102
 *               message: Service atau Layanan tidak ditemukan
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

router.post(
  '/transaction',
  verifyToken,
  transactionController.transaction
)

module.exports = router