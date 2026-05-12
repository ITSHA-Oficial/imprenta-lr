const express = require('express')
const cors = require('cors')
const helmet = require('helmet')
const rateLimit = require('express-rate-limit')
const path = require('path')
const fs = require('fs')
require('dotenv').config()

const quoteRoutes = require('./src/routes/quoteRoutes')

const app = express()
const PORT = process.env.PORT || 3000

// Crear carpeta pdfs si no existe
const pdfsDir = path.join(__dirname, 'pdfs')
if (!fs.existsSync(pdfsDir)) fs.mkdirSync(pdfsDir)

// Seguridad
app.use(helmet())
app.use(cors())
app.use(express.json())

// Servir PDFs como archivos estáticos
app.use('/pdfs', express.static(pdfsDir))

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: { error: 'Demasiadas peticiones, intenta más tarde.' },
})
app.use('/api/', limiter)

// Ruta de prueba
app.get('/', (req, res) => {
  res.json({ message: 'ITSHA Backend funcionando ✅' })
})

// Rutas de cotización
app.use('/api/quote', quoteRoutes)

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`)
})