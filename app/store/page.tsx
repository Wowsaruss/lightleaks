'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { cameras } from '@/data/cameras'
import { Camera } from '@/types'

export default function StorePage() {
  const [selectedFormat, setSelectedFormat] = useState<string>('all')
  const [selectedBrand, setSelectedBrand] = useState<string>('all')

  const formats = ['all', '35mm', 'medium-format', 'instant', 'large-format']
  const brands = ['all', ...Array.from(new Set(cameras.map(c => c.brand)))]

  const filteredCameras = cameras.filter(camera => {
    const formatMatch = selectedFormat === 'all' || camera.format === selectedFormat
    const brandMatch = selectedBrand === 'all' || camera.brand === selectedBrand
    return formatMatch && brandMatch
  })

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-gray-50 border-b border-gray-200 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Camera Collection</h1>
          <p className="text-xl text-gray-600">
            Discover our curated selection of refurbished film cameras
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Filters */}
        <div className="mb-8 flex flex-wrap gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Format</label>
            <select
              value={selectedFormat}
              onChange={(e) => setSelectedFormat(e.target.value)}
              className="border border-gray-300 rounded-md px-4 py-2 bg-white text-gray-900 focus:ring-2 focus:ring-gray-900 focus:border-transparent"
            >
              {formats.map(format => (
                <option key={format} value={format}>
                  {format === 'all' ? 'All Formats' : format.charAt(0).toUpperCase() + format.slice(1)}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Brand</label>
            <select
              value={selectedBrand}
              onChange={(e) => setSelectedBrand(e.target.value)}
              className="border border-gray-300 rounded-md px-4 py-2 bg-white text-gray-900 focus:ring-2 focus:ring-gray-900 focus:border-transparent"
            >
              {brands.map(brand => (
                <option key={brand} value={brand}>
                  {brand === 'all' ? 'All Brands' : brand}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Results count */}
        <div className="mb-6">
          <p className="text-gray-600">
            Showing {filteredCameras.length} camera{filteredCameras.length !== 1 ? 's' : ''}
          </p>
        </div>

        {/* Camera Grid */}
        {filteredCameras.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredCameras.map((camera) => (
              <Link
                key={camera.id}
                href={`/store/${camera.id}`}
                className="group bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition"
              >
                <div className="aspect-square bg-gray-100 relative overflow-hidden">
                  {camera.images?.length > 0 && camera.images[0] ? (
                    <Image
                      src={camera.images[0]}
                      alt={`${camera.brand} ${camera.model}`}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-300"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center text-gray-400 group-hover:scale-110 transition-transform">
                      <svg className="w-24 h-24" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </div>
                  )}
                  {camera.condition === 'excellent' && (
                    <div className="absolute top-4 right-4 bg-green-500 text-white text-xs font-semibold px-2 py-1 rounded z-10">
                      Excellent
                    </div>
                  )}
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 group-hover:text-gray-700 transition">
                        {camera.brand} {camera.model}
                      </h3>
                      <p className="text-sm text-gray-500 uppercase mt-1">{camera.format}</p>
                    </div>
                  </div>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">{camera.description}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-2xl font-bold text-gray-900">${camera.price}</span>
                    {camera.inStock ? (
                      <span className="text-sm text-green-600 font-medium">In Stock</span>
                    ) : (
                      <span className="text-sm text-gray-500 font-medium">Out of Stock</span>
                    )}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-xl text-gray-600 mb-4">No cameras found matching your filters.</p>
            <button
              onClick={() => {
                setSelectedFormat('all')
                setSelectedBrand('all')
              }}
              className="text-gray-900 font-semibold hover:underline"
            >
              Clear filters
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

