import Link from 'next/link'
import Image from 'next/image'

interface ProductCardProps {
  name: string
  description: string
  image: string
  slug: string
  category: string
}

export default function ProductCard({ name, description, image, slug, category }: ProductCardProps) {
  return (
    <div className="bg-gray-light rounded-lg overflow-visible group relative pt-[60px] md:pt-[100px]">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full flex justify-center">
        <div className="relative w-[120px] h-[120px] md:w-[200px] md:h-[200px]">
          <Image
            src={image}
            alt={name}
            fill
            className="object-contain"
            sizes="(max-width: 768px) 120px, 200px"
          />
        </div>
      </div>
      <div className="p-6 pt-8 md:pt-12 text-center">
        <h3 className="text-h6 mb-4">{name}</h3>
        <Link
          href={`/${category}/${slug}`}
          className="text-subtitle text-black/50 hover:text-primary inline-flex items-center gap-2 group/link transition-colors"
        >
          Shop
          <svg width="8" height="12" xmlns="http://www.w3.org/2000/svg" className="group-hover/link:translate-x-1 transition-transform">
            <path d="M1.322 1l5 5-5 5" stroke="currentColor" strokeWidth="2" fill="none" fillRule="evenodd"/>
          </svg>
        </Link>
      </div>
    </div>
  )
}



