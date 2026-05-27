const express = require('express')
const router = express.Router()

const getProductAllRoutesController = require('../controllers/getProductAllRoutesController')
const { verifyToken } = require('../middlewares/authMiddleware')

/**
 * @swagger
 * /products/prepaid:
 *   get:
 *     summary: Get Product Prepaid
 *     description: |
 *       API untuk mendapatkan daftar produk prepaid (PPOB)
 *
 *       Digunakan untuk menampilkan produk seperti:
 *       1. Pulsa all operator
 *       2. E-money
 *       3. Paket data
 *       4. Topup
 *       4. Layanan digital lainnya
 *
 *       Ketentuan:
 *
 *       1. Service ini harus menggunakan Bearer Token JWT untuk mengaksesnya
 *       2. Data diambil dari tabel productsprepaid
 *       3. Dapat difilter berdasarkan category (optional)
 *
 *     tags:
 *       - 2. Module Information
 *
 *     security:
 *       - bearerAuth: []
 *
 *     parameters:
 *       - in: query
 *         name: category
 *         required: false
 *         schema:
 *           type: string
 *           default: pulsa
 *         description: Filter produk berdasarkan kategori (pulsa, voucher_game, emoney, data, bicara, topup, dll)
 *
 *     responses:
 *       200:
 *         description: Success
 *         content:
 *           application/json:
 *             example:
 *               status: 0
 *               message: Sukses
 *               data:
 *                 - product_name: Pulsa Telkomsel 10K
 *                   product_code: TSEL10
 *                   product_category: pulsa
 *                   icon_url: https://domain.com/icon.png
 *                   product_buyer_price: 11000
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
  '/products/prepaid',
  verifyToken,
  getProductAllRoutesController.getProductsPrepaid
)

module.exports = router