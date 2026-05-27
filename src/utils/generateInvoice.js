const generateInvoice = () => {
  const now = new Date()
  const date = now.toISOString().split('T')[0].replace(/-/g, '')
  const random = Math.floor(100000 + Math.random() * 900000)

  return `INV-IAK-${date}-${random}`
}

module.exports = generateInvoice