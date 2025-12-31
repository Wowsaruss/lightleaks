'use client'

import { useState } from 'react'
import { galleryImages } from '@/data/gallery'
import { GalleryImage } from '@/types'

export default function GalleryPage() {
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null)
  const [filter, setFilter] = useState<'all' | 'for-sale'>('all')

  const filteredImages = filter === 'all' 
    ? galleryImages 
    : galleryImages.filter(img => img.forSale)

  const tags = Array.from(new Set(galleryImages.flatMap(img => img.tags)))

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-gray-50 border-b border-gray-200 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Gallery</h1>
          <p className="text-xl text-gray-600">
            A collection of photographs captured on film. Many prints are available for purchase.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Filters */}
        <div className="mb-8 flex flex-wrap gap-4 items-center">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Filter</label>
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value as 'all' | 'for-sale')}
              className="border border-gray-300 rounded-md px-4 py-2 bg-white text-gray-900 focus:ring-2 focus:ring-gray-900 focus:border-transparent"
            >
              <option value="all">All Images</option>
              <option value="for-sale">Available for Purchase</option>
            </select>
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredImages.map((image) => (
            <div
              key={image.id}
              className="group relative bg-gray-100 aspect-square rounded-lg overflow-hidden cursor-pointer hover:shadow-xl transition"
              onClick={() => setSelectedImage(image)}
            >
              <div className="absolute inset-0 flex items-center justify-center text-gray-400">
                <svg className="w-24 h-24" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition flex items-center justify-center">
                <div className="text-white opacity-0 group-hover:opacity-100 transition text-center p-4">
                  <h3 className="text-xl font-bold mb-2">{image.title}</h3>
                  {image.forSale && image.price && (
                    <p className="text-lg">${image.price}</p>
                  )}
                </div>
              </div>
              {image.forSale && (
                <div className="absolute top-4 right-4 bg-green-500 text-white text-xs font-semibold px-2 py-1 rounded">
                  For Sale
                </div>
              )}
            </div>
          ))}
        </div>

        {filteredImages.length === 0 && (
          <div className="text-center py-12">
            <p className="text-xl text-gray-600">No images found.</p>
          </div>
        )}
      </div>

      {/* Image Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-black bg-opacity-75 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div
            className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative">
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-4 right-4 bg-white rounded-full p-2 hover:bg-gray-100 transition z-10"
              >
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
              <div className="aspect-video bg-gray-100 flex items-center justify-center">
                <svg className="w-32 h-32 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
            </div>
            <div className="p-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">{selectedImage.title}</h2>
              {selectedImage.description && (
                <p className="text-gray-600 mb-6">{selectedImage.description}</p>
              )}
              
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                {selectedImage.camera && (
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Camera</p>
                    <p className="font-semibold text-gray-900">{selectedImage.camera}</p>
                  </div>
                )}
                {selectedImage.film && (
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Film</p>
                    <p className="font-semibold text-gray-900">{selectedImage.film}</p>
                  </div>
                )}
              </div>

              {selectedImage.tags.length > 0 && (
                <div className="mb-6">
                  <p className="text-sm text-gray-500 mb-2">Tags</p>
                  <div className="flex flex-wrap gap-2">
                    {selectedImage.tags.map((tag, index) => (
                      <span
                        key={index}
                        className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {selectedImage.forSale && selectedImage.price ? (
                <div className="border-t border-gray-200 pt-6">
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-2xl font-bold text-gray-900">${selectedImage.price}</span>
                    <span className="text-sm text-gray-600">Print available</span>
                  </div>
                  <button className="w-full bg-gray-900 text-white px-8 py-4 rounded-md font-semibold hover:bg-gray-800 transition">
                    Purchase Print
                  </button>
                  <p className="text-sm text-gray-600 text-center mt-4">
                    High-quality print on archival paper. Various sizes available.
                  </p>
                </div>
              ) : (
                <div className="border-t border-gray-200 pt-6">
                  <p className="text-gray-600 text-center">This image is not currently available for purchase.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

