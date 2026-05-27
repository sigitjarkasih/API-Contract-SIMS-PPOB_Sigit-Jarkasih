const db = require('../config/database')
const generateInvoice = require('../utils/generateInvoice')

exports.topUp = async (req, res) => {
  try {
    const userId = req.user.id
    const { top_up_amount } = req.body

    // ======================
    // VALIDASI AMOUNT
    // ======================
    if (
      !top_up_amount ||
      typeof top_up_amount !== 'number' ||
      top_up_amount <= 0
    ) {
      return res.status(400).json({
        status: 102,
        message: 'Parameter amount hanya boleh angka dan tidak boleh lebih kecil dari 0',
        data: null
      })
    }

    // ======================
    // CEK NOMINAL TOPUP DARI PRODUCT
    // ======================
    const productRes = await db.query(
      `SELECT id, product_name, product_seller_price
       FROM productsprepaid
       WHERE product_category = 'topup'
       AND product_seller_price = $1
       AND is_status = 1`,
      [top_up_amount]
    )

    if (productRes.rows.length === 0) {
      return res.status(400).json({
        status: 102,
        message: 'Nominal top up tidak ditemukan',
        data: null
      })
    }

    const product = productRes.rows[0]

    // ======================
    // GET USER BALANCE
    // ======================
    const userRes = await db.query(
      `SELECT balance FROM users WHERE id = $1`,
      [userId]
    )

    if (userRes.rows.length === 0) {
      return res.status(401).json({
        status: 108,
        message: 'Token tidak tidak valid atau kadaluwarsa',
        data: null
      })
    }

    const user = userRes.rows[0]

    const balanceBefore = parseFloat(user.balance)
    const balanceAfter = balanceBefore + top_up_amount

    // ======================
    // GENERATE INVOICE (NEW SYSTEM)
    // ======================
    const invoice = generateInvoice()

    // ======================
    // UPDATE BALANCE
    // ======================
    await db.query(
      `UPDATE users SET balance = $1 WHERE id = $2`,
      [balanceAfter, userId]
    )

    // ======================
    // INSERT TRANSACTION
    // ======================
    await db.query(
      `INSERT INTO transactions (
        user_id,
        product_id,
        invoice_number,
        transaction_type,
        amount,
        balance_before,
        balance_after,
        status,
        description
      ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9)`,
      [
        userId,
        product.id,
        invoice,
        'TOPUP',
        top_up_amount,
        balanceBefore,
        balanceAfter,
        'SUCCESS',
        'Top Up Balance'
      ]
    )

    // ======================
    // RESPONSE
    // ======================
    return res.status(200).json({
      status: 0,
      message: 'Top Up Balance berhasil',
      data: {
        top_up_amount: top_up_amount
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