'use client'

import Link from 'next/link'
import { useState } from 'react'

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="text-2xl font-bold tracking-tight text-gray-900 hover:text-gray-700 transition">
            LightLeaks
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-gray-700 hover:text-gray-900 font-medium transition">
              Home
            </Link>
            <Link href="/store" className="text-gray-700 hover:text-gray-900 font-medium transition">
              Cameras
            </Link>
            <Link href="/gallery" className="text-gray-700 hover:text-gray-900 font-medium transition">
              Gallery
            </Link>
            <Link href="/about" className="text-gray-700 hover:text-gray-900 font-medium transition">
              About
            </Link>
            <Link href="/contact" className="text-gray-700 hover:text-gray-900 font-medium transition">
              Contact
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 rounded-md text-gray-700 hover:text-gray-900"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 space-y-4">
            <Link href="/" className="block text-gray-700 hover:text-gray-900 font-medium transition">
              Home
            </Link>
            <Link href="/store" className="block text-gray-700 hover:text-gray-900 font-medium transition">
              Cameras
            </Link>
            <Link href="/gallery" className="block text-gray-700 hover:text-gray-900 font-medium transition">
              Gallery
            </Link>
            <Link href="/about" className="block text-gray-700 hover:text-gray-900 font-medium transition">
              About
            </Link>
            <Link href="/contact" className="block text-gray-700 hover:text-gray-900 font-medium transition">
              Contact
            </Link>
          </div>
        )}
      </div>
    </nav>
  )
}

