async function saveToGoogleSheets(quoteData) {
  const url = process.env.GOOGLE_SHEETS_WEBHOOK_URL
  if (!url) {
    console.warn('⚠️ GOOGLE_SHEETS_WEBHOOK_URL no configurado. Lead no guardado.')
    return
  }

  const payload = {
    Cliente: quoteData.client.name,
    WhatsApp: quoteData.client.whatsapp,
    Email: quoteData.client.email || '',
    Producto: quoteData.productName,
    Especificaciones: JSON.stringify(quoteData.options || {}),
    Cantidad: quoteData.quantity,
    Fecha: new Date().toLocaleDateString('es-PE'),
  }

  try {
    await fetch(url, {
      method: 'POST',
      body: JSON.stringify(payload),
      headers: { 'Content-Type': 'application/json' },
    })
  } catch (error) {
    console.error('Error al guardar en Google Sheets:', error.message)
  }
}

module.exports = { saveToGoogleSheets }