const db = require('../config/database')
const bcrypt = require('bcryptjs')

exports.register = async (req, res) => {

  try {

    let {
      first_name,
      last_name,
      email,
      password
    } = req.body

    // =========================
    // VALIDASI BODY
    // =========================
    if (
      !req.body ||
      Object.keys(req.body).length === 0
    ) {

      return res.status(400).json({
        status: 102,
        message:
          'Request body tidak boleh kosong'
      })

    }

    // =========================
    // TRIM STRING
    // =========================
    first_name = first_name?.trim()
    last_name = last_name?.trim()
    email = email?.trim().toLowerCase()
    password = password?.trim()

    // =========================
    // VALIDASI FIELD WAJIB
    // =========================
    const requiredFields = [
      'first_name',
      'last_name',
      'email',
      'password'
    ]

    const missingFields =
      requiredFields.filter(
        field => !req.body[field]
      )

    if (missingFields.length > 0) {

      return res.status(400).json({
        status: 102,
        message:
          `Field wajib: ${missingFields.join(', ')}`
      })

    }

    // =========================
    // VALIDASI TIPE DATA
    // =========================
    if (
      typeof first_name !== 'string' ||
      typeof last_name !== 'string' ||
      typeof email !== 'string' ||
      typeof password !== 'string'
    ) {

      return res.status(400).json({
        status: 102,
        message:
          'Semua field harus berupa string'
      })

    }

    // =========================
    // VALIDASI FIRST NAME
    // =========================
    if (first_name.length < 2) {

      return res.status(400).json({
        status: 102,
        message:
          'First name minimal 2 karakter'
      })

    }

    // =========================
    // VALIDASI LAST NAME
    // =========================
    if (last_name.length < 2) {

      return res.status(400).json({
        status: 102,
        message:
          'Last name minimal 2 karakter'
      })

    }

    // =========================
    // VALIDASI EMAIL
    // =========================
    const emailRegex =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!emailRegex.test(email)) {

      return res.status(400).json({
        status: 102,
        message:
          'Format email tidak valid'
      })

    }

    // =========================
    // VALIDASI PASSWORD
    // =========================
    if (password.length < 8) {

      return res.status(400).json({
        status: 102,
        message:
          'Password minimal 8 karakter'
      })

    }

    // =========================
    // VALIDASI PASSWORD KOMPLEKS
    // =========================
    const passwordRegex =
      /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d).{8,}$/

    if (!passwordRegex.test(password)) {

      return res.status(400).json({
        status: 102,
        message:
          'Password harus mengandung huruf besar, huruf kecil, dan angka'
      })

    }

    // =========================
    // CEK EMAIL TERDAFTAR
    // =========================
    const checkEmail = await db.query(
      `
      SELECT id
      FROM users
      WHERE email = $1
      `,
      [email]
    )

    if (checkEmail.rows.length > 0) {

      return res.status(409).json({
        status: 102,
        message:
          'Email sudah terdaftar'
      })

    }

    // =========================
    // HASH PASSWORD
    // =========================
    const hashedPassword =
      await bcrypt.hash(password, 10)

    // =========================
    // DEFAULT PROFILE IMAGE
    // =========================
    const profileImage =
      '/uploads/profile/default.png'

    // =========================
    // INSERT USER
    // =========================
    const insertUser = await db.query(
      `
      INSERT INTO users
      (
        first_name,
        last_name,
        email,
        password,
        profile_image
      )
      VALUES
      (
        $1,
        $2,
        $3,
        $4,
        $5
      )
      RETURNING
        first_name,
        last_name,
        email,
        profile_image,
        created_at
      `,
      [
        first_name,
        last_name,
        email,
        hashedPassword,
        profileImage
      ]
    )

    // =========================
    // SUCCESS
    // =========================
    return res.status(200).json({
      status: 0,
      message:
        'Registrasi berhasil silahkan login',
      data: insertUser.rows[0]
    })

  } catch (err) {

    console.error(
      'REGISTER ERROR:',
      err
    )

    return res.status(500).json({
      status: 500,
      message:
        'Internal server error'
    })

  }

}