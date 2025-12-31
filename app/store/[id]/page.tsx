import { notFound } from 'next/navigation'
import Image from 'next/image'
import { cameras } from '@/data/cameras'
import Link from 'next/link'

interface PageProps {
  params: {
    id: string
  }
}

export default function CameraDetailPage({ params }: PageProps) {
  const camera = cameras.find(c => c.id === params.id)

  if (!camera) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Breadcrumb */}
        <nav className="mb-8 text-sm">
          <ol className="flex space-x-2 text-gray-600">
            <li><Link href="/" className="hover:text-gray-900">Home</Link></li>
            <li>/</li>
            <li><Link href="/store" className="hover:text-gray-900">Store</Link></li>
            <li>/</li>
            <li className="text-gray-900">{camera.name}</li>
          </ol>
        </nav>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Image */}
          <div className="aspect-square bg-gray-100 rounded-lg overflow-hidden relative">
            {camera.images[0] ? (
              <Image
                src={camera.images[0]}
                alt={`${camera.brand} ${camera.model}`}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-gray-400">
                <svg className="w-48 h-48" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
            )}
          </div>

          {/* Details */}
          <div>
            <div className="mb-4">
              <span className="text-sm text-gray-500 uppercase">{camera.format}</span>
              {camera.condition === 'excellent' && (
                <span className="ml-3 bg-green-500 text-white text-xs font-semibold px-2 py-1 rounded">
                  Excellent Condition
                </span>
              )}
            </div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">{camera.name}</h1>
            <p className="text-3xl font-bold text-gray-900 mb-6">${camera.price}</p>

            <div className="mb-8">
              <p className="text-gray-700 leading-relaxed mb-6">{camera.description}</p>

              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Features</h3>
                <ul className="grid grid-cols-2 gap-2">
                  {camera.features.map((feature, index) => (
                    <li key={index} className="flex items-center text-gray-700">
                      <svg className="w-5 h-5 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              {camera.year && (
                <div className="mb-6">
                  <p className="text-sm text-gray-600">
                    <span className="font-semibold">Year:</span> {camera.year}
                  </p>
                </div>
              )}
            </div>

            <div className="border-t border-gray-200 pt-6">
              {camera.inStock ? (
                <div>
                  <button className="w-full bg-gray-900 text-white px-8 py-4 rounded-md font-semibold hover:bg-gray-800 transition text-lg mb-4">
                    Add to Cart
                  </button>
                  <p className="text-sm text-green-600 text-center">✓ In Stock - Ready to Ship</p>
                </div>
              ) : (
                <div>
                  <button disabled className="w-full bg-gray-300 text-gray-500 px-8 py-4 rounded-md font-semibold cursor-not-allowed text-lg mb-4">
                    Out of Stock
                  </button>
                  <p className="text-sm text-gray-600 text-center">This item is currently unavailable</p>
                </div>
              )}
            </div>

            <div className="mt-8 pt-8 border-t border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Shipping & Returns</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• Free shipping on orders over $200</li>
                <li>• 30-day return policy</li>
                <li>• All cameras tested and guaranteed</li>
                <li>• 1-year warranty on refurbished parts</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Related Cameras */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">You May Also Like</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {cameras
              .filter(c => c.id !== camera.id && c.format === camera.format)
              .slice(0, 4)
              .map((relatedCamera) => (
                <Link
                  key={relatedCamera.id}
                  href={`/store/${relatedCamera.id}`}
                  className="group bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition"
                >
                  <div className="aspect-square bg-gray-100 relative overflow-hidden">
                    {relatedCamera.images[0] ? (
                      <Image
                        src={relatedCamera.images[0]}
                        alt={`${relatedCamera.brand} ${relatedCamera.model}`}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-300"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                      />
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center text-gray-400">
                        <svg className="w-16 h-16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                      </div>
                    )}
                  </div>
                  <div className="p-4">
                    <h3 className="font-bold text-gray-900 group-hover:text-gray-700 transition">
                      {relatedCamera.brand} {relatedCamera.model}
                    </h3>
                    <p className="text-gray-900 font-bold mt-2">${relatedCamera.price}</p>
                  </div>
                </Link>
              ))}
          </div>
        </div>
      </div>
    </div>
  )
}

