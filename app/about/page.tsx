export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8">About LightLeaks</h1>
        
        <div className="prose prose-lg max-w-none">
          <p className="text-xl text-gray-600 mb-8 leading-relaxed">
            At LightLeaks, we are passionate about bringing new life to classic film cameras. 
            Each camera in our collection is carefully selected, meticulously refurbished, and 
            thoroughly tested to ensure it meets our high standards.
          </p>

          <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-6">Our Mission</h2>
          <p className="text-gray-700 mb-6 leading-relaxed">
            We believe that analog photography offers something unique that digital cannot replicate. 
            The tactile experience of loading film, the anticipation of developing, and the 
            beautiful imperfections that make each shot special—these are the moments we want to 
            preserve and share.
          </p>

          <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-6">The Refurbishment Process</h2>
          <p className="text-gray-700 mb-6 leading-relaxed">
            Every camera that passes through our workshop undergoes a comprehensive restoration process:
          </p>
          <ul className="list-disc list-inside text-gray-700 space-y-3 mb-6">
            <li>Complete disassembly and cleaning of all components</li>
            <li>Inspection and replacement of worn or damaged parts</li>
            <li>Lubrication and calibration of mechanical systems</li>
            <li>Testing with film to ensure proper functionality</li>
            <li>Final quality check and cosmetic touch-ups</li>
          </ul>

          <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-6">Our Gallery</h2>
          <p className="text-gray-700 mb-6 leading-relaxed">
            Beyond cameras, we also showcase photography captured on film. Our gallery features 
            work shot with the very cameras we refurbish, demonstrating their capabilities and 
            the beauty of analog photography. Many prints are available for purchase.
          </p>

          <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-6">Why Choose LightLeaks?</h2>
          <div className="grid md:grid-cols-2 gap-6 mt-8">
            <div className="p-6 bg-gray-50 rounded-lg">
              <h3 className="text-xl font-bold text-gray-900 mb-3">Quality Guaranteed</h3>
              <p className="text-gray-700">
                Every camera is tested with film before it leaves our workshop. We stand behind 
                our work with a satisfaction guarantee.
              </p>
            </div>
            <div className="p-6 bg-gray-50 rounded-lg">
              <h3 className="text-xl font-bold text-gray-900 mb-3">Expert Restoration</h3>
              <p className="text-gray-700">
                Our team has years of experience working with vintage cameras. We understand 
                the intricacies of each model and brand.
              </p>
            </div>
            <div className="p-6 bg-gray-50 rounded-lg">
              <h3 className="text-xl font-bold text-gray-900 mb-3">Curated Selection</h3>
              <p className="text-gray-700">
                We carefully select cameras that are worth restoring, focusing on models known 
                for their reliability and image quality.
              </p>
            </div>
            <div className="p-6 bg-gray-50 rounded-lg">
              <h3 className="text-xl font-bold text-gray-900 mb-3">Community Focus</h3>
              <p className="text-gray-700">
                We're part of the film photography community and understand what photographers 
                need and want from their equipment.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

