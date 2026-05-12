import { useState } from 'react'
import ProductCard from '../components/ProductCard'
import ProductDetail from '../components/ProductDetail'
import QuoteForm from '../components/QuoteForm'
import productos from '../data/productos.json'

function CatalogPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [quoteRequest, setQuoteRequest] = useState(null)

  const filteredProducts = productos.filter((prod) => {
    const term = searchTerm.toLowerCase().trim()
    if (!term) return true
    return (
      prod.nombre.toLowerCase().includes(term) ||
      prod.categoria.toLowerCase().includes(term) ||
      Object.values(prod.specs || {})
        .flat()
        .some((spec) => spec.toLowerCase().includes(term))
    )
  })

  const handleProductClick = (product) => setSelectedProduct(product)

  const handleRequestQuote = (request) => {
    setQuoteRequest(request)
  }

  const handleSubmitQuote = async (fullRequest) => {
    
  try {
    const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3000'
    const response = await fetch(`${apiUrl}/api/quote`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(fullRequest),
    })

    if (!response.ok) throw new Error('Error en el servidor')

    const data = await response.json()

    // Redirigir a WhatsApp de Elizabeth
    window.open(data.whatsappUrl, '_blank')

    // Cerrar modales y resetear
    setQuoteRequest(null)
    setSelectedProduct(null)

    alert('¡Cotización enviada! Elizabeth te contactará pronto.')
  } catch (error) {
    console.error('Error al enviar cotización:', error)
    alert('Hubo un problema. Intenta de nuevo.')
  }
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Barra de búsqueda */}
      <div className="mb-8">
        <input
          type="text"
          placeholder="¿Qué producto buscas?"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full max-w-xl mx-auto block px-6 py-3 rounded-full border border-gray-200 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent text-sm"
        />
      </div>

      {/* Grid de productos */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filteredProducts.map((product) => (
          <div key={product.id} onClick={() => handleProductClick(product)} className="cursor-pointer">
            <ProductCard product={product} />
          </div>
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <p className="text-center text-gray-500 mt-12">No se encontraron productos.</p>
      )}

      {selectedProduct && !quoteRequest && (
        <ProductDetail
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onRequestQuote={handleRequestQuote}
        />
      )}

      {quoteRequest && (
        <QuoteForm
          request={quoteRequest}
          onSubmit={handleSubmitQuote}
          onBack={() => setQuoteRequest(null)}
        />
      )}
    </div>
  )
}

export default CatalogPage