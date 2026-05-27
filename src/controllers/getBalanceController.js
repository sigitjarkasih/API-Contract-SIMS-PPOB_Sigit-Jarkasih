const db = require('../config/database')

exports.getBalance = async (req, res) => {
  try {

    // =========================
    // AMBIL USER ID DARI JWT
    // =========================
    const userId = req.user?.id

    if (!userId) {
      return res.status(401).json({
        status: 108,
        message: 'Token tidak valid'
      })
    }

    // =========================
    // QUERY BERDASARKAN ID
    // =========================
    const result = await db.query(
      `
      SELECT balance
      FROM users
      WHERE id = $1
      `,
      [userId]
    )

    if (result.rows.length === 0) {
      return res.status(404).json({
        status: 102,
        message: 'User tidak ditemukan'
      })
    }

    return res.status(200).json({
      status: 0,
      message: 'Get Balance Berhasil',
      data: {
        balance: Number(result.rows[0].balance)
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