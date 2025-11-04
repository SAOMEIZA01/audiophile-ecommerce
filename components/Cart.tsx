'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useCart } from '@/contexts/CartContext'

interface CartProps {
  isOpen: boolean
  onClose: () => void
}

export default function Cart({ isOpen, onClose }: CartProps) {
  const cartRef = useRef<HTMLDivElement>(null)
  const { items, removeItem, clearCart, updateQuantity, total, itemCount } = useCart()

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (cartRef.current && !cartRef.current.contains(event.target as Node)) {
        onClose()
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside)
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  return (
    <>
      <div className="fixed inset-0 bg-black/50 z-40" />
      <div
        ref={cartRef}
        className="fixed top-[90px] right-6 lg:right-[calc((100vw-1110px)/2)] bg-white rounded-lg shadow-2xl z-50 w-[90vw] max-w-[377px] p-8"
      >
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-h6">Cart ({itemCount})</h2>
          {items.length > 0 && (
            <button
              onClick={clearCart}
              className="text-black/50 hover:text-primary text-body underline"
              aria-label="Remove all items"
            >
              Remove all
            </button>
          )}
        </div>

        {items.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16">
            <p className="text-body text-black/50">Your cart is empty</p>
          </div>
        ) : (
          <>
            <div className="max-h-[400px] overflow-y-auto space-y-6 mb-6">
              {items.map((item) => (
                <div key={item.product.id} className="flex items-center gap-4">
                  <div className="relative w-16 h-16 bg-gray-light rounded-lg overflow-hidden flex-shrink-0">
                    {/* Product image placeholder */}
                    <div className="absolute inset-0 flex items-center justify-center text-xs text-black/20">
                      IMG
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-subtitle font-bold truncate">{item.product.name}</p>
                    <p className="text-body text-black/50">${item.product.price.toLocaleString()}</p>
                  </div>
                  <div className="flex items-center bg-gray-light">
                    <button
                      onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                      className="px-3 py-2 text-black/50 hover:text-primary text-body"
                      aria-label="Decrease quantity"
                    >
                      -
                    </button>
                    <span className="px-3 py-2 text-subtitle">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                      className="px-3 py-2 text-black/50 hover:text-primary text-body"
                      aria-label="Increase quantity"
                    >
                      +
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between mt-8 pt-8 border-t border-gray-light mb-6">
              <span className="text-body text-black/50 uppercase">Total</span>
              <span className="text-h6">${total.toLocaleString()}</span>
            </div>

            <Link
              href="/checkout"
              onClick={onClose}
              className="block w-full bg-primary hover:bg-primary-light text-white py-4 px-8 text-subtitle uppercase text-center transition-colors"
            >
              Checkout
            </Link>
          </>
        )}
      </div>
    </>
  )
}

