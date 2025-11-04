'use client'

import Link from 'next/link'
import { useState } from 'react'
import Cart from './Cart'
import { useCart } from '@/contexts/CartContext'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [cartOpen, setCartOpen] = useState(false)
  const { itemCount } = useCart()

  return (
    <>
      <header className="bg-black text-white relative z-50">
        <div className="max-w-container mx-auto container-padding">
          <div className="flex items-center justify-between py-8 border-b border-white/10">
            {/* Mobile Menu Button */}
            <button
              className="lg:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Menu"
            >
              <svg width="16" height="15" xmlns="http://www.w3.org/2000/svg">
                <g fill="#FFF" fillRule="evenodd">
                  <path d="M0 0h16v1H0zM0 6h16v1H0zM0 12h16v1H0z"/>
                </g>
              </svg>
            </button>

            {/* Logo */}
            <Link href="/" className="flex-1 lg:flex-initial text-center lg:text-left">
              <h1 className="text-2xl font-bold">audiophile</h1>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex gap-8">
              <Link href="/" className="text-sm font-bold tracking-widest uppercase hover:text-primary transition-colors">
                Home
              </Link>
              <Link href="/headphones" className="text-sm font-bold tracking-widest uppercase hover:text-primary transition-colors">
                Headphones
              </Link>
              <Link href="/speakers" className="text-sm font-bold tracking-widest uppercase hover:text-primary transition-colors">
                Speakers
              </Link>
              <Link href="/earphones" className="text-sm font-bold tracking-widest uppercase hover:text-primary transition-colors">
                Earphones
              </Link>
            </nav>

            {/* Cart */}
            <button
              onClick={() => setCartOpen(!cartOpen)}
              className="ml-4 lg:ml-8 relative flex items-center justify-center w-8 h-8 hover:opacity-70 transition-opacity"
              aria-label="Cart"
            >
              <svg width="23" height="20" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 23 20" className="w-full h-full">
                <path d="M8.625 15.833c1.132 0 2.054.935 2.054 2.084 0 1.148-.922 2.083-2.054 2.083-1.132 0-2.054-.935-2.054-2.083 0-1.15.922-2.084 2.054-2.084zm9.857 0c1.132 0 2.054.935 2.054 2.084 0 1.148-.922 2.083-2.054 2.083-1.132 0-2.054-.935-2.054-2.083 0-1.15.922-2.084 2.054-2.084zm-9.857 1.39a.69.69 0 00-.685.694.69.69 0 00.685.694.69.69 0 00.685-.694.69.69 0 00-.685-.695zm9.857 0a.69.69 0 00-.685.694.69.69 0 00.685.694.69.69 0 00.685-.694.69.69 0 00-.685-.695zM4.717 0c.315 0 .59.21.665.516l.048.159l.67 4.516c.127.859.57 1.406 1.074 1.406h12.268c.486 0 .919-.54 1.074-1.406l.67-4.516a.672.672 0 01.665-.515h1.369a.69.69 0 010 1.378H20.49l-.48 3.137H6.043l-.671-4.516a.672.672 0 00-.665-.516H4.717zm-.49 5.556h14.855l.224 1.511H5.946l-.719-1.511z" fill="#FFF" fillRule="nonzero"/>
              </svg>
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-primary text-white text-[10px] leading-none font-bold rounded-full min-w-[18px] h-[18px] flex items-center justify-center px-1.5">
                  {itemCount > 99 ? '99+' : itemCount}
                </span>
              )}
            </button>
          </div>

          {/* Mobile Menu Overlay */}
          {isMenuOpen && (
            <>
              <div 
                className="lg:hidden fixed inset-0 top-[90px] bg-black/50 z-40"
                onClick={() => setIsMenuOpen(false)}
              />
              <div className="lg:hidden absolute top-full left-0 right-0 bg-white text-black z-50">
                <div className="container-padding py-8">
                  <nav className="flex flex-col gap-6">
                    <Link 
                      href="/headphones" 
                      className="text-lg font-bold tracking-widest uppercase"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      Headphones
                    </Link>
                    <Link 
                      href="/speakers" 
                      className="text-lg font-bold tracking-widest uppercase"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      Speakers
                    </Link>
                    <Link 
                      href="/earphones" 
                      className="text-lg font-bold tracking-widest uppercase"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      Earphones
                    </Link>
                  </nav>
                </div>
              </div>
            </>
          )}
        </div>
      </header>
      <Cart isOpen={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  )
}

