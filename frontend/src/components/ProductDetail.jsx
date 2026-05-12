import { useState } from 'react'

function ProductDetail({ product, onClose, onRequestQuote }) {
  const [selectedOptions, setSelectedOptions] = useState({})
  const [quantity, setQuantity] = useState(1)

  const handleOptionChange = (specName, value) => {
    setSelectedOptions((prev) => ({ ...prev, [specName]: value }))
  }

  const handleSubmit = () => {
    const request = {
      productId: product.id,
      productName: product.nombre,
      options: selectedOptions,
      quantity: quantity,
    }
    onRequestQuote(request)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto p-6 relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 text-2xl"
        >
          ✕
        </button>

        <img
          src={product.imagen}
          alt={product.nombre}
          className="w-full h-56 object-contain rounded-xl mb-6 bg-gray-50"
        />

        <h2 className="text-xl font-bold text-gray-800 mb-2">{product.nombre}</h2>
        <p className="text-sm text-gray-500 mb-4">{product.categoria}</p>

        {product.specs &&
          Object.entries(product.specs).map(([specName, options]) => (
            <div key={specName} className="mb-5">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                {specName}
              </label>
              <div className="flex flex-wrap gap-2">
                {options.map((option) => (
                  <button
                    key={option}
                    onClick={() => handleOptionChange(specName, option)}
                    className={`px-4 py-2 rounded-full text-xs font-medium border transition-colors ${
                      selectedOptions[specName] === option
                        ? 'bg-blue-600 text-white border-blue-600'
                        : 'bg-white text-gray-700 border-gray-200 hover:border-blue-300'
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
          ))}

        <div className="mb-6">
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Cantidad
          </label>
          <input
            type="number"
            min="1"
            value={quantity}
            onChange={(e) => setQuantity(Number(e.target.value))}
            className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        <button
          onClick={handleSubmit}
          disabled={Object.keys(selectedOptions).length !== Object.keys(product.specs || {}).length}
          className="w-full py-3 bg-green-600 text-white font-bold rounded-xl hover:bg-green-700 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
        >
          Solicitar Cotización
        </button>
      </div>
    </div>
  )
}

export default ProductDetail