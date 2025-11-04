import { notFound } from 'next/navigation'
import { getProductsByCategory } from '@/lib/data'
import ProductCard from '@/components/ProductCard'
import Link from 'next/link'

interface CategoryPageProps {
  params: {
    category: string
  }
}

export default function CategoryPage({ params }: CategoryPageProps) {
  const category = params.category
  const validCategories = ['headphones', 'speakers', 'earphones']
  
  if (!validCategories.includes(category)) {
    notFound()
  }

  const products = getProductsByCategory(category)

  return (
    <div className="bg-black text-white">
      {/* Category Header */}
      <div className="max-w-container mx-auto container-padding py-16 md:py-24">
        <h1 className="text-h1 md:text-[40px] text-center md:text-left uppercase">
          {category}
        </h1>
      </div>

      {/* Products */}
      <div className="max-w-container mx-auto container-padding pb-24">
        <div className="flex flex-col gap-32 md:gap-40">
          {products.map((product, index) => (
            <div
              key={product.id}
              className={`flex flex-col ${
                index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
              } items-center gap-8 md:gap-16 lg:gap-32`}
            >
              {/* Product Image */}
              <div className="flex-1 w-full">
                <div className="relative aspect-square max-w-[540px] mx-auto lg:mx-0">
                  <div className="absolute inset-0 bg-gray-light rounded-lg" />
                  {/* Image placeholder - replace with actual image */}
                </div>
              </div>

              {/* Product Info */}
              <div className="flex-1 text-center lg:text-left">
                {product.new && (
                  <span className="text-overline text-primary block mb-4">New Product</span>
                )}
                <h2 className="text-h2 md:text-[40px] mb-6">{product.name}</h2>
                <p className="text-body text-white/75 mb-8">{product.description}</p>
                <Link
                  href={`/${category}/${product.slug}`}
                  className="inline-block bg-primary hover:bg-primary-light px-8 py-4 text-white text-subtitle uppercase transition-colors"
                >
                  See Product
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Category Links */}
      <div className="max-w-container mx-auto container-padding pb-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-4 lg:gap-8">
          <ProductCard
            name="Headphones"
            description=""
            image="/assets/shared/desktop/image-category-thumbnail-headphones.png"
            slug="headphones"
            category="headphones"
          />
          <ProductCard
            name="Speakers"
            description=""
            image="/assets/shared/desktop/image-category-thumbnail-speakers.png"
            slug="speakers"
            category="speakers"
          />
          <ProductCard
            name="Earphones"
            description=""
            image="/assets/shared/desktop/image-category-thumbnail-earphones.png"
            slug="earphones"
            category="earphones"
          />
        </div>
      </div>

      {/* Best Audio Gear Section */}
      <div className="bg-white text-black">
        <div className="max-w-container mx-auto container-padding py-32">
          <div className="flex flex-col md:flex-row items-center gap-12 md:gap-16">
            <div className="flex-1 order-2 md:order-1">
              <h2 className="text-h2 md:text-[40px] mb-8 text-center md:text-left">
                Bringing you the<br />
                <span className="text-primary">best</span> audio gear
              </h2>
              <p className="text-body text-black/50 text-center md:text-left">
                Located at the heart of New York City, Audiophile is the premier store for high end headphones,
                earphones, speakers, and audio accessories. We have a large showroom and luxury demonstration
                rooms available for you to browse and experience a wide range of our products. Stop by our store
                to meet some of the fantastic people who make Audiophile the best place to buy your portable audio
                equipment.
              </p>
            </div>
            <div className="flex-1 order-1 md:order-2">
              <div className="relative w-full aspect-square rounded-lg overflow-hidden">
                <div className="absolute inset-0 bg-gray-light" />
                {/* Image will be placed here */}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}






