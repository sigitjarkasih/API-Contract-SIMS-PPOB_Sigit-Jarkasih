const db = require('../config/database')

exports.updateProfile = async (req, res) => {
  try {
    const email = req.user.email
    const { first_name, last_name } = req.body

    // =========================
    // VALIDASI INPUT
    // =========================
    if (!first_name || !last_name) {
      return res.status(400).json({
        status: 102,
        message: 'first_name dan last_name wajib diisi'
      })
    }

    // =========================
    // UPDATE DATA USER
    // =========================
    const result = await db.query(
      `
      UPDATE users
      SET first_name = $1,
          last_name = $2
      WHERE email = $3
      RETURNING email, first_name, last_name, profile_image
      `,
      [first_name, last_name, email]
    )

    // =========================
    // USER NOT FOUND
    // =========================
    if (result.rows.length === 0) {
      return res.status(404).json({
        status: 102,
        message: 'User tidak ditemukan'
      })
    }

    const user = result.rows[0]

    // =========================
    // FORMAT RESPONSE SESUAI REQUEST KAMU
    // =========================
    return res.status(200).json({
      status: 0,
      message: 'Update Pofile berhasil',
      data: {
        email: user.email,
        first_name: user.first_name,
        last_name: user.last_name,
        profile_image: user.profile_image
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