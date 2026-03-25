import { Link, createFileRoute } from '@tanstack/react-router'
import { ProductAIAssistant } from '@/components/ProductAIAssistant'
import products from '@/data/products'

export const Route = createFileRoute('/')({
  component: ProductsIndex,
})

function ProductsIndex() {
  return (
    <div className="max-w-7xl mx-auto px-5 py-10 lg:flex lg:gap-10">
      {/* Product list */}
      <div className="flex-1">
        <h1 className="text-3xl font-bold mb-10">Our Products</h1>
        <div className="space-y-20">
          {products.map((product, index) => (
            <div
              key={product.id}
              className={`flex flex-col md:flex-row items-stretch gap-8 ${
                index % 2 === 1 ? 'md:flex-row-reverse' : ''
              }`}
            >
              <div className="w-full md:w-[55%]">
                <Link
                  to="/products/$productId"
                  params={{ productId: product.id.toString() }}
                  className="block"
                >
                  <div className="w-full aspect-[4/3] overflow-hidden rounded-2xl">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                </Link>
              </div>

              <div className="w-full md:w-[45%] flex items-center">
                <div className="rounded-2xl p-8 border w-full">
                  <h2 className="text-2xl font-bold mb-3">{product.name}</h2>
                  <p className="mb-4 leading-relaxed text-gray-600">
                    {product.shortDescription}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="text-2xl font-bold">
                      ${product.price.toLocaleString()}
                    </div>
                    <Link
                      to="/products/$productId"
                      params={{ productId: product.id.toString() }}
                      className="px-4 py-2 rounded-lg bg-black text-white text-sm hover:bg-gray-800 transition-colors"
                    >
                      Learn more
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* AI Assistant sidebar */}
      <div className="hidden lg:flex lg:w-96 lg:flex-col lg:sticky lg:top-6 lg:self-start lg:h-[calc(100vh-6rem)]">
        <ProductAIAssistant />
      </div>

      {/* Mobile AI Assistant */}
      <div className="mt-12 lg:hidden h-[480px]">
        <ProductAIAssistant />
      </div>
    </div>
  )
}
