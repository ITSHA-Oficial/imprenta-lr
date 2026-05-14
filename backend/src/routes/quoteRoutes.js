const express = require('express')
const path = require('path')
const fs = require('fs')
const router = express.Router()
const { generateQuotePDF } = require('../services/pdfGenerator')
const { sendQuoteEmail } = require('../services/emailService')
const { saveToGoogleSheets } = require('../services/googleSheetsService')

router.post('/', async (req, res) => {
  try {
    const quoteData = req.body

    // 1. Generar PDF
    const pdfBuffer = await generateQuotePDF(quoteData)

    // 2. Guardar PDF en carpeta pública
    const pdfsDir = path.join(__dirname, '..', '..', 'pdfs')
    if (!fs.existsSync(pdfsDir)) fs.mkdirSync(pdfsDir)
    
    const filename = `cotizacion_${Date.now()}.pdf`
    fs.writeFileSync(path.join(pdfsDir, filename), pdfBuffer)
    const pdfUrl = `https://${req.get('host')}/pdfs/${filename}`

    // 3. Enviar correo (si falla, NO detiene el proceso)
    if (quoteData.client.email) {
      // CORREO DESACTIVADO TEMPORALMENTE - Reactivar cuando SendGrid esté configurado
      // sendQuoteEmail(pdfBuffer, quoteData.client.email).catch(err => {
      //   console.error('Error enviando correo:', err.message)
      // })
    }

    // 4. Guardar en Google Sheets (no bloqueante)
    saveToGoogleSheets(quoteData).catch(err => {
      console.error('Error guardando en Sheets:', err.message)
    })

    // 5. Generar mensaje para WhatsApp
    const specsText = Object.entries(quoteData.options || {})
      .map(([k, v]) => `${k}: ${v}`)
      .join(', ')
    const message = `Hola Elizabeth, solicito cotización de: ${quoteData.productName} (${specsText}). Cantidad: ${quoteData.quantity}. 📄 Ver PDF: ${pdfUrl}`
    const whatsappUrl = `https://wa.me/51947112803?text=${encodeURIComponent(message)}`

    // 6. Responder al frontend
    res.json({
      success: true,
      whatsappUrl,
      pdfUrl,
      message: 'Cotización enviada correctamente.',
    })
  } catch (error) {
    console.error('Error en cotización:', error)
    res.status(500).json({ error: 'Error al procesar la cotización.' })
  }
})

module.exports = router