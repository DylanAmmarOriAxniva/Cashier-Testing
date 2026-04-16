export const generateInvoiceNumber = () => {
  const now = new Date()
  const y = now.getFullYear().toString()
  const m = `${now.getMonth() + 1}`.padStart(2, '0')
  const d = `${now.getDate()}`.padStart(2, '0')
  const random = Math.floor(1000 + Math.random() * 9000)

  return `INV-${y}${m}${d}-${random}`
}
