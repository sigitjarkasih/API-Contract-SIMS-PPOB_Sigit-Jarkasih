const db = require('../config/database')

exports.getProductsPrepaid = async (req, res) => {
  try {

    const { category } = req.query

    let query = `
      SELECT
        id,
        product_name,
        product_sku,
        product_category,
        product_buyer_price,
        icon_url
      FROM productsprepaid
      WHERE is_status = 1
    `

    const values = []

    // FILTER CATEGORY
    if (category) {
      query += ` AND product_category = $1`
      values.push(category)
    }

    query += ` ORDER BY id ASC`

    const result = await db.query(query, values)

    return res.status(200).json({
      status: 0,
      message: 'Sukses',
      data: result.rows
    })

  } catch (err) {

    console.error('GET PRODUCT ERROR:', err)

    return res.status(500).json({
      status: 500,
      message: 'Internal server error',
      data: null
    })
  }
}