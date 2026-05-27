const express = require('express')

const router = express.Router()

const authController =
  require(
    '../controllers/authLoginController.js'
  )

/**
 * @swagger
 * /login:
 *   post:
 *     summary: Login User
 *     description: |
 *       API Login Public (Tidak perlu Token untuk mengaksesnya)
 *
 *       Digunakan untuk melakukan login dan mendapatkan authentication berupa JWT (Json Web Token)
 *
 *       Ketentuan :
 *
 *       1. Parameter request email harus terdapat validasi format email
 *       2. Parameter request password Length minimal 8 karakter
 *       3. JWT yang digenerate harus memuat payload email dan di set expiration selama 12 jam dari waktu di generate
 *       4. Handling Response sesuai dokumentasi Response dibawah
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
 *               - email
 *               - password
 *
 *             properties:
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
 *         description: Login berhasil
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
 *                   example: Login sukses
 *
 *                 data:
 *                   type: object
 *
 *                   properties:
 *                     token:
 *                       type: string
 *                       example: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9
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
 *                   example: Parameter email tidak sesuai format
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
 *                   example: 103
 *
 *                 message:
 *                   type: string
 *                   example: Username atau password salah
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
  '/login',
  authController.login
)

module.exports = router