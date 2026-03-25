import { Link } from '@tanstack/react-router'
import products from '@/data/products'

interface Props {
  productId: number
}

export function ProductRecommendation({ productId }: Props) {
  const product = products.find((p) => p.id === productId)
  if (!product) return null

  return (
    <div className="mt-3 rounded-xl border bg-white overflow-hidden shadow-sm max-w-sm">
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-36 object-cover"
      />
      <div className="p-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-indigo-600 mb-1">
          Recommended
        </p>
        <h3 className="font-bold text-base mb-1">{product.name}</h3>
        <p className="text-sm text-gray-600 mb-3 line-clamp-2">
          {product.shortDescription}
        </p>
        <div className="flex items-center justify-between">
          <span className="font-bold text-lg">
            ${product.price.toLocaleString()}
          </span>
          <Link
            to="/products/$productId"
            params={{ productId: product.id.toString() }}
            className="text-sm px-4 py-1.5 rounded-lg bg-black text-white hover:bg-gray-800 transition-colors"
          >
            View
          </Link>
        </div>
      </div>
    </div>
  )
}
