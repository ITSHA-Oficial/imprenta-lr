const express = require('express')
const cors = require('cors')
const helmet = require('helmet')
const rateLimit = require('express-rate-limit')
const path = require('path')
const fs = require('fs')
require('dotenv').config()

const app = express()
const PORT = process.env.PORT || 3000

// Crear carpeta pdfs si no existe
const pdfsDir = path.join(__dirname, 'pdfs')
if (!fs.existsSync(pdfsDir)) fs.mkdirSync(pdfsDir)

// Seguridad
app.use(helmet())
app.use(cors())
app.use(express.json())

// Servir PDFs
app.use('/pdfs', express.static(pdfsDir))

// Healthcheck para Railway
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'healthy' })
})

// Ruta de prueba
app.get('/', (req, res) => {
  res.json({ message: 'ITSHA Backend funcionando ✅' })
})

// Rutas de cotización
const quoteRoutes = require('./src/routes/quoteRoutes')
app.use('/api/quote', quoteRoutes)

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Servidor corriendo en puerto ${PORT}`)
})