const nodemailer = require('nodemailer')

async function sendQuoteEmail(pdfBuffer, clientEmail) {
  if (!process.env.EMAIL_FROM || !process.env.EMAIL_PASS) {
    console.log('ℹ️ Correo no configurado. Se omite el envío a', clientEmail)
    return false
  }

  try {
    const transporter = nodemailer.createTransport({
      host: 'smtp.gmail.com',
      port: 587,
      secure: false,
      auth: {
        user: process.env.EMAIL_FROM,
        pass: process.env.EMAIL_PASS,
      },
      tls: {
        rejectUnauthorized: false
      }
    })

    const mailOptions = {
      from: `LR Imprenta <${process.env.EMAIL_FROM}>`,
      to: clientEmail,
      subject: 'Tu cotización con LR Imprenta',
      text: 'Adjuntamos tu solicitud de cotización. Elizabeth te contactará pronto.',
      attachments: [
        {
          filename: 'cotizacion.pdf',
          content: pdfBuffer,
          contentType: 'application/pdf',
        },
      ],
    }

    await transporter.sendMail(mailOptions)
    console.log('✅ Correo enviado a', clientEmail)
    return true
  } catch (error) {
    console.error('Error al enviar correo:', error.message)
    return false
  }
}

module.exports = { sendQuoteEmail }