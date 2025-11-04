import Hero from '@/components/Hero'
import ProductCard from '@/components/ProductCard'
import Link from 'next/link'
import Image from 'next/image'

export default function Home() {
  return (
    <>
      <Hero />
      
      {/* Categories */}
      <section className="max-w-container mx-auto container-padding mt-24 md:mt-40">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-20 md:gap-4 lg:gap-8">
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
      </section>

      {/* ZX9 Speaker Section */}
      <section className="max-w-container mx-auto container-padding mt-24 md:mt-40">
        <div className="bg-primary rounded-lg overflow-hidden">
          <div className="flex flex-col md:flex-row items-center gap-12 p-8 md:p-16 lg:p-24">
            <div className="flex-1 relative h-[300px] md:h-[400px] w-full flex items-center justify-center">
              {/* Speaker image - decorative circles pattern */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="absolute w-[558px] h-[558px] rounded-full border-2 border-white/20" />
                <div className="absolute w-[472px] h-[472px] rounded-full border-2 border-white/20" />
                <div className="relative w-full h-full max-w-[350px]">
                <div className="absolute inset-0 bg-[url('/assets/shared/desktop/image-category-thumbnail-speakers.png')] bg-cover bg-center" />
                </div>
              </div>
            </div>
            <div className="flex-1 text-white text-center md:text-left">
              <h2 className="text-h2 md:text-[56px] mb-8">ZX9<br />Speaker</h2>
              <p className="text-body text-white/75 mb-8">
                Upgrade to premium speakers that are phenomenally built to deliver truly remarkable sound.
              </p>
              <Link
                href="/speakers/zx9-speaker"
                className="inline-block bg-black hover:bg-gray-dark px-8 py-4 text-white text-subtitle uppercase transition-colors"
              >
                See Product
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ZX7 Speaker Section */}
      <section className="max-w-container mx-auto container-padding mt-6 md:mt-12">
        <div className="relative rounded-lg overflow-hidden">
          <div className="absolute inset-0 bg-[url('/assets/home/desktop/image-speaker-zx7.jpg')] bg-cover bg-center" />
          <div className="relative bg-gradient-to-r from-transparent to-black/20 p-16 md:p-24">
            <div className="max-w-md">
              <h2 className="text-h2 mb-8 text-white">ZX7 Speaker</h2>
              <Link
                href="/speakers/zx7-speaker"
                className="inline-block bg-transparent border-2 border-black hover:bg-black hover:text-white px-8 py-4 text-black text-subtitle uppercase transition-colors"
              >
                See Product
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* YX1 Earphones Section */}
      <section className="max-w-container mx-auto container-padding mt-12 md:mt-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          <div className="relative rounded-lg overflow-hidden aspect-square">
            <div className="absolute inset-0 bg-[url('/assets/home/desktop/image-earphones-yx1.jpg')] bg-cover bg-center" />
          </div>
          <div className="bg-gray-light rounded-lg p-16 md:p-24 flex flex-col justify-center">
            <h2 className="text-h2 mb-8">YX1 Earphones</h2>
            <Link
              href="/earphones/yx1-earphones"
              className="inline-block bg-transparent border-2 border-black hover:bg-black hover:text-white px-8 py-4 text-black text-subtitle uppercase transition-colors"
            >
              See Product
            </Link>
          </div>
        </div>
      </section>

      {/* Best Audio Gear Section */}
      <section className="max-w-container mx-auto container-padding mt-32 md:mt-40 mb-24">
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
              <div className="absolute inset-0 bg-[url('/assets/shared/desktop/image-best-gear.jpg')] bg-cover bg-center" />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}



