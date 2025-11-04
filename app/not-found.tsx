import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-white">
      <div className="text-center">
        <h1 className="text-h1 mb-8">404</h1>
        <p className="text-body text-black/50 mb-8">Page not found</p>
        <Link
          href="/"
          className="inline-block bg-primary hover:bg-primary-light px-8 py-4 text-white text-subtitle uppercase transition-colors"
        >
          Go Home
        </Link>
      </div>
    </div>
  )
}






