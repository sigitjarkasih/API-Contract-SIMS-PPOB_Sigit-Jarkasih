const express = require('express')
const router = express.Router()

const profileImageEditController = require('../controllers/profileImageEditController')
const upload = require('../middlewares/upload')
const { verifyToken } = require('../middlewares/authMiddleware')

/**
 * @swagger
 * /profile/image:
 *   put:
 *     summary: Update Profile Image
 *     description: |
 *       API Update Profile Image Private (memerlukan Token untuk mengaksesnya)
 *
 *       Digunakan untuk mengupdate foto profile User
 *
 *       Ketentuan:
 *
 *       1. Service ini harus menggunakan Bearer Token JWT untuk mengaksesnya
 *       2. Tidak ada parameter email di query param URL ataupun request body
 *       3. Parameter user diambil dari payload JWT yang didapatkan dari hasil login
 *       4. File upload menggunakan multipart/form-data
 *       5. Handling response sesuai dokumentasi response di bawah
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
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required:
 *               - profile_image
 *             properties:
 *               profile_image:
 *                 type: string
 *                 format: binary
 *                 description: File gambar profile user
 *
 *     responses:
 *       200:
 *         description: Success
 *         content:
 *           application/json:
 *             example:
 *               status: 0
 *               message: Update Profile Image berhasil
 *               data:
 *                 email: user@nutech-integrasi.com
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
  '/profile/image',
  verifyToken,
  upload.single('profile_image'),
  profileImageEditController.updateProfileImage
)

module.exports = router