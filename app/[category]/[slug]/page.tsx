'use client'

import { notFound } from 'next/navigation'
import { getProductBySlug } from '@/lib/data'
import Image from 'next/image'
import Link from 'next/link'
import ProductCard from '@/components/ProductCard'
import { useState } from 'react'
import { useCart } from '@/contexts/CartContext'

interface ProductPageProps {
  params: {
    category: string
    slug: string
  }
}

export default function ProductPage({ params }: ProductPageProps) {
  const [quantity, setQuantity] = useState(1)
  const { addItem } = useCart()
  const product = getProductBySlug(params.slug)

  if (!product || product.category !== params.category) {
    notFound()
  }

  const handleAddToCart = () => {
    addItem(product, quantity)
    setQuantity(1)
  }

  return (
    <>
      <div className="bg-white">
        <div className="max-w-container mx-auto container-padding pt-8 pb-16">
          <Link
            href={`/${params.category}`}
            className="inline-block text-body text-black/50 hover:text-primary mb-8 transition-colors"
          >
            Go Back
          </Link>

          {/* Product Header */}
          <div className="flex flex-col lg:flex-row items-center gap-8 md:gap-16 lg:gap-32 mb-24 md:mb-32">
            {/* Product Image */}
            <div className="flex-1 w-full">
              <div className="relative aspect-square max-w-[540px] mx-auto lg:mx-0 rounded-lg overflow-hidden bg-gray-light">
                {/* Image placeholder */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-black/20 text-2xl">Product Image</span>
                </div>
              </div>
            </div>

            {/* Product Info */}
            <div className="flex-1 text-center lg:text-left">
              {product.new && (
                <span className="text-overline text-primary block mb-4">New Product</span>
              )}
              <h1 className="text-h1 md:text-[40px] mb-6">{product.name}</h1>
              <p className="text-body text-black/50 mb-8">{product.description}</p>
              <p className="text-h6 mb-8">${product.price.toLocaleString()}</p>

              {/* Add to Cart */}
              <div className="flex items-center gap-4 justify-center lg:justify-start">
                <div className="flex items-center bg-gray-light">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-6 py-4 text-black/50 hover:text-primary"
                    aria-label="Decrease quantity"
                  >
                    -
                  </button>
                  <span className="px-6 py-4 text-subtitle">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-6 py-4 text-black/50 hover:text-primary"
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>
                <button
                  onClick={handleAddToCart}
                  className="bg-primary hover:bg-primary-light px-8 py-4 text-white text-subtitle uppercase transition-colors"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          </div>

          {/* Features and Includes */}
          <div className="flex flex-col lg:flex-row gap-16 lg:gap-32 mb-24 md:mb-32">
            <div className="flex-1">
              <h2 className="text-h3 mb-8">Features</h2>
              <p className="text-body text-black/50 whitespace-pre-line">
                {product.features}
              </p>
            </div>
            <div className="flex-1 lg:max-w-[350px]">
              <h2 className="text-h3 mb-8">In the Box</h2>
              <ul className="space-y-2">
                {product.includes.map((item, index) => (
                  <li key={index} className="flex items-start gap-4">
                    <span className="text-primary text-body font-bold">{item.quantity}x</span>
                    <span className="text-body text-black/50">{item.item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Gallery */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8 mb-24 md:mb-32">
            <div className="flex flex-col gap-4 md:gap-8">
              <div className="relative aspect-square rounded-lg overflow-hidden bg-gray-light">
                {/* Gallery image 1 */}
              </div>
              <div className="relative aspect-square rounded-lg overflow-hidden bg-gray-light">
                {/* Gallery image 2 */}
              </div>
            </div>
            <div className="relative aspect-[635/592] rounded-lg overflow-hidden bg-gray-light">
              {/* Gallery image 3 */}
            </div>
          </div>

          {/* You May Also Like */}
          <div className="mb-24">
            <h2 className="text-h3 text-center mb-12 md:mb-16">You may also like</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-4 lg:gap-8">
              {product.others.map((other) => (
                <div key={other.slug} className="text-center">
                  <div className="relative aspect-square rounded-lg overflow-hidden bg-gray-light mb-8">
                    {/* Other product image */}
                  </div>
                  <h3 className="text-h5 mb-8">{other.name}</h3>
                  <Link
                    href={`/${getProductBySlug(other.slug)?.category || params.category}/${other.slug}`}
                    className="inline-block bg-primary hover:bg-primary-light px-8 py-4 text-white text-subtitle uppercase transition-colors"
                  >
                    See Product
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Category Links */}
      <div className="bg-white">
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
      </div>

      {/* Best Audio Gear Section */}
      <div className="bg-white">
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
    </>
  )
}

