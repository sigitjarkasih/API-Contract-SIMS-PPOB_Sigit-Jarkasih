const express = require('express')

const router = express.Router()

const profileController =
  require('../controllers/profileController')

const {
  verifyToken
} = require('../middlewares/authMiddleware')

/**
 * @swagger
 * /profile:
 *   get:
 *     summary: Get Profile User
 *     description: |
 *       API Profile Private (memerlukan Token untuk mengaksesnya)
 *
 *       Digunakan untuk mendapatkan informasi profile User
 *
 *       Ketentuan :
 *
 *       1. Service ini harus menggunakan Bearer Token JWT untuk mengaksesnya
 *       2. Tidak ada parameter email di query param url ataupun request body, parameter email diambil dari payload JWT yang didapatkan dari hasil login
 *       3. Handling Response sesuai dokumentasi Response dibawah
 *
 *     tags:
 *       - 1. Module Membership
 *
 *     security:
 *       - bearerAuth: []
 *
 *     responses:
 *       200:
 *         description: Berhasil mendapatkan data profile
 *
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *
 *               properties:
 *                 status:
 *                   type: integer
 *                   example: 0
 *
 *                 message:
 *                   type: string
 *                   example: Sukses
 *
 *                 data:
 *                   type: object
 *
 *                   properties:
 *                     email:
 *                       type: string
 *                       example: sigitjarkasih01@gmail.com
 *
 *                     first_name:
 *                       type: string
 *                       example: Sigit
 *
 *                     last_name:
 *                       type: string
 *                       example: Jarkasih
 *
 *                     profile_image:
 *                       type: string
 *                       example: /uploads/profile/default.png
 *
 *       401:
 *         description: Unauthorized
 *
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *
 *               properties:
 *                 status:
 *                   type: integer
 *                   example: 108
 *
 *                 message:
 *                   type: string
 *                   example: Token tidak valid atau kadaluwarsa
 */

router.get(
  '/profile',
  verifyToken,
  profileController.getProfile
)

module.exports = router