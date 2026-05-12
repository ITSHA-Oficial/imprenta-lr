const PDFDocument = require('pdfkit')

function generateQuotePDF(quoteData) {
  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({ size: 'A4', margin: 50 })
    const chunks = []

    doc.on('data', (chunk) => chunks.push(chunk))
    doc.on('end', () => resolve(Buffer.concat(chunks)))
    doc.on('error', reject)

    // Logo (placeholder)
    doc.fontSize(24).font('Helvetica-Bold').text('LR IMPRENTA Y PUBLICIDAD', { align: 'center' })
    doc.moveDown(0.5)
    doc.fontSize(12).font('Helvetica').text('Cotización sin Precio', { align: 'center' })
    doc.moveDown(1.5)
    doc.fontSize(11).text(`Fecha: ${new Date().toLocaleDateString('es-PE')}`, { align: 'right' })
    doc.moveDown(2)

    // Datos del cliente
    doc.font('Helvetica-Bold').text('Datos del cliente')
    doc.moveDown(0.5)
    doc.font('Helvetica').fontSize(11)
    doc.text(`Nombre: ${quoteData.client.name}`)
    doc.text(`WhatsApp: ${quoteData.client.whatsapp}`)
    if (quoteData.client.email) doc.text(`Correo: ${quoteData.client.email}`)
    doc.moveDown(2)

    // Producto solicitado
    doc.font('Helvetica-Bold').text('Producto solicitado')
    doc.moveDown(0.5)
    doc.font('Helvetica').fontSize(11)
    doc.text(`Producto: ${quoteData.productName}`)
    doc.text(`Cantidad: ${quoteData.quantity}`)
    doc.moveDown(1)

    // Especificaciones
    doc.font('Helvetica-Bold').text('Especificaciones')
    doc.moveDown(0.5)
    doc.font('Helvetica').fontSize(11)
    for (const [key, value] of Object.entries(quoteData.options || {})) {
      doc.text(`${key}: ${value}`)
    }
    doc.moveDown(3)

    // Mensaje final
    doc.font('Helvetica-Bold').fontSize(12).text('¡Solicitud Recibida!', { align: 'center' })
    doc.moveDown(0.5)
    doc.font('Helvetica').fontSize(11).text('Elizabeth te contactará pronto con el precio final.', { align: 'center' })

    doc.end()
  })
}

module.exports = { generateQuotePDF }