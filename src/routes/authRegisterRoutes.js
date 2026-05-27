const express = require('express')

const router = express.Router()

const authController =
  require('../controllers/authRegisterController.js')

/**
 * @swagger
 * /registration:
 *   post:
 *     summary: Register User
 *     description: |
 *       API Registration Public (Tidak perlu Token untuk mengaksesnya)
 *
 *       Digunakan untuk melakukan registrasi User agar bisa Login kedalam aplikasi
 *
 *       Ketentuan :
 *
 *       1. Parameter request email harus terdapat validasi format email
 *       2. Parameter request password Length minimal 8 karakter
 *       3. Handling Response sesuai dokumentasi Response dibawah
 *
 *     tags:
 *       - 1. Module Membership
 *
 *     requestBody:
 *       required: true
 *
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *
 *             required:
 *               - first_name
 *               - last_name
 *               - email
 *               - password
 *
 *             properties:
 *               first_name:
 *                 type: string
 *                 example: Sigit
 *
 *               last_name:
 *                 type: string
 *                 example: Jarkasih
 *
 *               email:
 *                 type: string
 *                 example: sigitjarkasih01@gmail.com
 *
 *               password:
 *                 type: string
 *                 example: SigitJr01
 *
 *     responses:
 *       200:
 *         description: Registrasi berhasil silahkan login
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
 *                   example: Registrasi berhasil silahkan login
 *
 *                 data:
 *                   type: object
 *
 *                   properties:
 *                     id:
 *                       type: integer
 *                       example: 1
 *
 *                     first_name:
 *                       type: string
 *                       example: Sigit
 *
 *                     last_name:
 *                       type: string
 *                       example: Jarkasih
 *
 *                     email:
 *                       type: string
 *                       example: sigitjarkasih01@gmail.com
 *
 *                     profile_image:
 *                       type: string
 *                       example: /uploads/profile/default.png
 *
 *                     created_at:
 *                       type: string
 *                       example: 2026-05-27T10:00:00.000Z
 *
 *       400:
 *         description: Bad Request
 *
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *
 *               properties:
 *                 status:
 *                   type: integer
 *                   example: 102
 *
 *                 message:
 *                   type: string
 *                   example: Paramter email tidak sesuai format
 *
 *       409:
 *         description: Conflict
 *
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *
 *               properties:
 *                 status:
 *                   type: integer
 *                   example: 102
 *
 *                 message:
 *                   type: string
 *                   example: Email sudah terdaftar
 *
 *       500:
 *         description: Internal Server Error
 *
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *
 *               properties:
 *                 status:
 *                   type: integer
 *                   example: 500
 *
 *                 message:
 *                   type: string
 *                   example: Internal server error
 */

router.post(
  '/registration',
  authController.register
)

module.exports = router