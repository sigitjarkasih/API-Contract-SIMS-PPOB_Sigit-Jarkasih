const db = require('../config/database')

exports.getProfile = async (req, res) => {
  try {

    // =========================
    // VALIDASI TOKEN PAYLOAD
    // =========================
    if (!req.user) {
      return res.status(401).json({
        status: 108,
        message: 'req.user tidak ditemukan (middleware belum jalan / token invalid)'
      })
    }

    if (!req.user.email) {
      return res.status(401).json({
        status: 108,
        message: 'Email tidak ada di token payload'
      })
    }

    const email = req.user.email

    // =========================
    // GET USER
    // =========================
    const getUser = await db.query(
      `
      SELECT
        first_name,
        last_name,
        email,
        profile_image,
        created_at
      FROM users
      WHERE email = $1
      `,
      [email]
    )

    // =========================
    // USER NOT FOUND
    // =========================
    if (getUser.rows.length === 0) {
      return res.status(404).json({
        status: 102,
        message: 'User tidak ditemukan'
      })
    }

    // =========================
    // SUCCESS
    // =========================
    return res.status(200).json({
      status: 0,
      message: 'Sukses',
      data: getUser.rows[0]
    })

  } catch (err) {

    console.error('GET PROFILE ERROR:', err)

    return res.status(500).json({
      status: 500,
      message: 'Internal server error'
    })
  }
}