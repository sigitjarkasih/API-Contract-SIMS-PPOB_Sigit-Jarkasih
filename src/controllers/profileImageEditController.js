const db = require('../config/database')

exports.updateProfileImage = async (req, res) => {
  try {
    const email = req.user.email

    // =========================
    // VALIDASI FILE
    // =========================
    if (!req.file) {
      return res.status(400).json({
        status: 102,
        message: 'Image tidak ditemukan'
      })
    }

    // =========================
    // URL IMAGE
    // =========================
    const imageUrl = `/uploads/profile/${req.file.filename}`

    // =========================
    // UPDATE DB
    // =========================
    const result = await db.query(
      `
      UPDATE users
      SET profile_image = $1
      WHERE email = $2
      RETURNING email, first_name, last_name, profile_image
      `,
      [imageUrl, email]
    )

    if (result.rows.length === 0) {
      return res.status(404).json({
        status: 102,
        message: 'User tidak ditemukan'
      })
    }

    const user = result.rows[0]

    // =========================
    // RESPONSE
    // =========================
    return res.status(200).json({
      status: 0,
      message: 'Update Profile Image berhasil',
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