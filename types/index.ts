export interface Camera {
  id: string
  name: string
  brand: string
  model: string
  format: '35mm' | 'medium-format' | 'instant' | 'large-format'
  price: number
  condition: 'excellent' | 'very-good' | 'good'
  description: string
  features: string[]
  images: string[]
  year?: number
  inStock: boolean
}

export interface GalleryImage {
  id: string
  title: string
  description?: string
  imageUrl: string
  price?: number
  camera?: string
  film?: string
  forSale: boolean
  tags: string[]
}

