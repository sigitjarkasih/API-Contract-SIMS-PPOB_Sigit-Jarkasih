const express = require('express')
const router = express.Router()

const profileEditController = require('../controllers/profileEditController')

const { verifyToken } = require('../middlewares/authMiddleware')

/**
 * @swagger
 * /profile:
 *   put:
 *     summary: Update Profile User (By Login)
 *     description: |
 *       API Update Profile Private (memerlukan Token untuk mengaksesnya)
 *
 *       Digunakan untuk mengupdate data profile User
 *
 *       Ketentuan:
 *
 *       1. Service ini harus menggunakan Bearer Token JWT untuk mengaksesnya
 *       2. Tidak ada parameter email di query param URL ataupun request body
 *       3. Parameter user diambil dari payload JWT yang didapatkan dari hasil login
 *       4. Handling response sesuai dokumentasi response di bawah
 *
 *     tags:
 *       - 1. Module Membership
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
 *               - first_name
 *               - last_name
 *             properties:
 *               first_name:
 *                 type: string
 *                 example: Sigit
 *               last_name:
 *                 type: string
 *                 example: Jarkasih
 *
 *     responses:
 *       200:
 *         description: Success
 *         content:
 *           application/json:
 *             example:
 *               status: 0
 *               message: Update Profile berhasil
 *               data:
 *                 email: sigitjarkasih01@gmail.com
 *                 first_name: Sigit
 *                 last_name: Jarkasih
 *                 profile_image: /uploads/profile/default.png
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

router.put(
  '/profile',
  verifyToken,
  profileEditController.updateProfile
)

module.exports = router