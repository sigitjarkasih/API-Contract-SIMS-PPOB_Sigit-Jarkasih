const db = require('../config/database')

exports.getHistory = async (req, res) => {
  try {
    const userId = req.user.id

    let { offset, limit } = req.query

    offset = offset ? parseInt(offset) : 0
    limit = limit ? parseInt(limit) : null

    let query = `
      SELECT
        invoice_number,
        transaction_type,
        description,
        amount as total_amount,
        created_at as created_on
      FROM transactions
      WHERE user_id = $1
      ORDER BY created_at DESC
    `

    const params = [userId]

    if (limit !== null && !isNaN(limit)) {
      query += ` LIMIT $2 OFFSET $3`
      params.push(limit, offset)
    }

    const result = await db.query(query, params)

    return res.status(200).json({
      status: 0,
      message: 'Get History Berhasil',
      data: {
        offset,
        limit: limit ?? result.rows.length,
        records: result.rows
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