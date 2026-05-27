const db = require('../config/database')

exports.getProductsPrepaid = async (req, res) => {
  try {

    const { category } = req.query

    // =========================
    // BASE QUERY
    // =========================
    let query = `
      SELECT
        product_name,
        product_code,
        product_category,
        icon_url,
        product_buyer_price
      FROM productsprepaid
    `

    let params = []

    // =========================
    // FILTER CATEGORY
    // =========================
    if (category) {

      // cek apakah category ada di DB
      const checkCategory = await db.query(
        `
        SELECT DISTINCT product_category
        FROM productsprepaid
        WHERE product_category = $1
        `,
        [category]
      )
      // category tidak di temukan di DB
      if (checkCategory.rows.length === 0) {
        return res.status(404).json({
          status: 102,
          message: 'Category tidak ditemukan',
          data: null
        })
      }

      query += ` WHERE product_category = $1`
      params.push(category)
    }

    query += ` ORDER BY product_name ASC`

    const result = await db.query(query, params)

    // =========================
    // SUCCESS
    // =========================
    return res.status(200).json({
      status: 0,
      message: 'Sukses',
      data: result.rows
    })

  } catch (err) {
    console.error('GET PRODUCT ERROR:', err)

    return res.status(500).json({
      status: 500,
      message: 'Internal server error'
    })
  }
}