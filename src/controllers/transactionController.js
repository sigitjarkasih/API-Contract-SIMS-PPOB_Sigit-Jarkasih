const db = require('../config/database')
const generateInvoice = require('../utils/generateInvoice')

exports.transaction = async (req, res) => {
  try {
    const userId = req.user.id
    const { product_sku } = req.body

    // ======================
    // VALIDASI INPUT
    // ======================
    if (!product_sku) {
      return res.status(400).json({
        status: 102,
        message: 'Service atau Layanan tidak ditemukan',
        data: null
      })
    }

    // ======================
    // CEK PRODUCT
    // ======================
    const productRes = await db.query(
      `SELECT id, product_name, product_sku, product_buyer_price
       FROM productsprepaid
       WHERE product_sku = $1
       AND is_status = 1`,
      [product_sku]
    )

    if (productRes.rows.length === 0) {
      return res.status(400).json({
        status: 102,
        message: 'Service atau Layanan tidak ditemukan',
        data: null
      })
    }

    const product = productRes.rows[0]

    // ======================
    // CEK USER BALANCE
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

    const currentBalance = parseFloat(user.balance)
    const totalAmount = parseFloat(product.product_buyer_price)

    if (currentBalance < totalAmount) {
      return res.status(400).json({
        status: 102,
        message: 'Saldo tidak mencukupi',
        data: null
      })
    }

    // ======================
    // GENERATE INVOICE (NEW SYSTEM)
    // ======================
    const invoice = generateInvoice()

    // ======================
    // UPDATE BALANCE USER (Langsung kurangi di DB untuk mencegah Race Condition)
    // ======================
    const updateBalanceRes = await db.query(
      `UPDATE users 
       SET balance = balance - $1 
       WHERE id = $2 
       RETURNING balance`,
      [totalAmount, userId]
    )

    // Ambil saldo aktual setelah berhasil dikurangi dari database
    const balanceAfter = parseFloat(updateBalanceRes.rows[0].balance)
    // Hitung mundur balanceBefore yang asli untuk log transaksi
    const balanceBefore = balanceAfter + totalAmount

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
        'PAYMENT',
        totalAmount,
        balanceBefore,
        balanceAfter,
        'SUCCESS',
        product.product_name
      ]
    )

    // ======================
    // RESPONSE
    // ======================
    return res.status(200).json({
      status: 0,
      message: 'Transaksi berhasil',
      data: {
        invoice_number: invoice,
        service_code: product.product_sku,
        service_name: product.product_name,
        transaction_type: 'PAYMENT',
        total_amount: totalAmount,
        created_on: new Date().toISOString()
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