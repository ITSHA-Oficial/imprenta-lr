function ProductCard({ product }) {
  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden border border-gray-100 hover:shadow-lg transition-shadow duration-300">
      <div className="h-48 bg-gray-100 flex items-center justify-center">
        <img
          src={product.imagen}
          alt={product.nombre}
          className="h-full w-full object-contain p-4"
          loading="lazy"
        />
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-gray-800 text-sm leading-tight mb-2">
          {product.nombre}
        </h3>
        <p className="text-xs text-gray-500 truncate">
          {product.categoria}
        </p>
      </div>
    </div>
  )
}

export default ProductCard