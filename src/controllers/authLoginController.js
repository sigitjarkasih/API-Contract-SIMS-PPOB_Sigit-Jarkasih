const db = require('../config/database')
const jwt = require('jsonwebtoken')

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body

    // =========================
    // VALIDASI INPUT
    // =========================
    if (!email || !password) {
      return res.status(400).json({
        status: 102,
        message: 'Email dan password wajib diisi'
      })
    }

    // =========================
    // CEK USER
    // =========================
    const user = await db.query(
      `SELECT id, email, password FROM users WHERE email = $1`,
      [email]
    )

    if (user.rows.length === 0) {
      return res.status(401).json({
        status: 103,
        message: 'Email atau password salah'
      })
    }

    // =========================
    // TODO: VALIDASI PASSWORD (bcrypt)
    // =========================
    const dataUser = user.rows[0]

    // =========================
    // GENERATE TOKEN
    // =========================
    const token = jwt.sign(
      {
        id: dataUser.id,
        email: dataUser.email
      },
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    )

    return res.status(200).json({
      status: 0,
      message: 'Login sukses',
      data: {
        token
      }
    })

  } catch (err) {
    console.error(err)
    return res.status(500).json({
      status: 500,
      message: 'Internal server error'
    })
  }
}