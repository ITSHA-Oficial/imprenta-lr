import { useState } from 'react'

function QuoteForm({ request, onSubmit, onBack }) {
  const [name, setName] = useState('')
  const [whatsapp, setWhatsapp] = useState('')
  const [email, setEmail] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (name.length < 3) return alert('El nombre es muy corto.')
    if (!/^9\d{8}$/.test(whatsapp)) return alert('WhatsApp inválido (9 dígitos, empieza con 9).')

    onSubmit({ ...request, client: { name, whatsapp, email } })
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6 space-y-5"
      >
        <h2 className="text-xl font-bold text-gray-800">Tus datos</h2>
        <p className="text-sm text-gray-500">
          Producto: <strong>{request.productName}</strong> — Cantidad: {request.quantity}
        </p>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">Nombre completo *</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">WhatsApp (9 dígitos) *</label>
          <input
            type="tel"
            value={whatsapp}
            onChange={(e) => setWhatsapp(e.target.value)}
            required
            placeholder="987654321"
            className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">Correo electrónico (opcional)</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled
            placeholder="Próximamente"
            className="w-full px-4 py-2 border border-gray-200 rounded-xl bg-gray-100 text-gray-400 cursor-not-allowed"
          />
        </div>

        <div className="flex gap-3">
          <button
            type="button"
            onClick={onBack}
            className="flex-1 py-3 border border-gray-200 text-gray-700 font-semibold rounded-xl hover:bg-gray-50 transition-colors"
          >
            Volver
          </button>
          <button
            type="submit"
            className="flex-1 py-3 bg-green-600 text-white font-bold rounded-xl hover:bg-green-700 transition-colors"
          >
            Enviar Cotización
          </button>
        </div>
      </form>
    </div>
  )
}

export default QuoteForm