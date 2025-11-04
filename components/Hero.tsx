import Link from 'next/link'
import Image from 'next/image'

export default function Hero() {
  return (
    <section className="bg-black text-white overflow-hidden">
      <div className="max-w-container mx-auto container-padding">
        <div className="flex flex-col lg:flex-row items-center lg:justify-between gap-8 py-24 md:py-32">
          <div className="flex-1 text-center lg:text-left order-2 lg:order-1">
            <span className="text-white/50 text-overline block mb-6">New Product</span>
            <h1 className="text-h1 md:text-[56px] mb-6">XX99 Mark II<br />Headphones</h1>
            <p className="text-body text-white/75 mb-10 max-w-[349px] mx-auto lg:mx-0">
              Experience natural, lifelike audio and exceptional build quality made for the passionate music enthusiast.
            </p>
            <Link
              href="/headphones/xx99-mark-two-headphones"
              className="inline-block bg-primary hover:bg-primary-light px-8 py-4 text-white text-subtitle uppercase transition-colors"
            >
              See Product
            </Link>
          </div>
          <div className="flex-1 w-full order-1 lg:order-2">
            <div className="relative w-full aspect-square max-w-[700px] mx-auto lg:mx-0">
              <Image
                src="/assets/home/desktop/image-hero.jpg"
                alt="XX99 Mark II Headphones"
                fill
                className="object-contain"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}



