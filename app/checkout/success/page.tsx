'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useCart } from '@/contexts/CartContext'
import { useEffect, useState } from 'react'

export default function CheckoutSuccess() {
  const { items, total } = useCart()
  const [orderTotal, setOrderTotal] = useState(0)

  useEffect(() => {
    const shipping = 50
    const vat = Math.round(total * 0.2)
    setOrderTotal(total + shipping + vat)
  }, [total])

  const firstItem = items[0]
  return (
    <div className="bg-gray-lighter min-h-screen py-24">
      <div className="max-w-container mx-auto container-padding">
        <div className="bg-white rounded-lg p-8 md:p-12 max-w-[540px] mx-auto">
          <div className="mb-8">
            <svg width="64" height="64" xmlns="http://www.w3.org/2000/svg">
              <circle cx="32" cy="32" r="32" fill="#D87D4A"/>
              <path d="M20.754 33.333l6.751 6.751 15.994-15.994" stroke="#FFF" strokeWidth="4" fill="none"/>
            </svg>
          </div>
          
          <h1 className="text-h2 md:text-[32px] mb-6">Thank you<br />for your order</h1>
          <p className="text-body text-black/50 mb-8">
            You will receive an email confirmation shortly.
          </p>

          {/* Order Summary */}
          <div className="grid grid-cols-1 md:grid-cols-5 mb-8 rounded-lg overflow-hidden">
            <div className="md:col-span-3 bg-gray-lighter p-6">
              {firstItem && (
                <div className="mb-4 pb-4 border-b border-black/10">
                  <div className="flex items-center gap-4">
                    <div className="relative w-12 h-12 bg-gray-light rounded-lg overflow-hidden flex-shrink-0">
                      {/* Image placeholder */}
                    </div>
                    <div className="flex-1">
                      <p className="text-subtitle font-bold">{firstItem.product.name}</p>
                      <p className="text-body text-black/50">${firstItem.product.price.toLocaleString()}</p>
                    </div>
                    <p className="text-body text-black/50">x{firstItem.quantity}</p>
                  </div>
                </div>
              )}
              {items.length > 1 && (
                <button className="text-body text-black/50 hover:text-primary">
                  and {items.length - 1} other item(s)
                </button>
              )}
            </div>
            <div className="md:col-span-2 bg-black text-white p-6 flex flex-col justify-center">
              <p className="text-body text-white/50 mb-2 uppercase">Grand Total</p>
              <p className="text-h6">${orderTotal.toLocaleString()}</p>
            </div>
          </div>

          <Link
            href="/"
            className="block w-full bg-primary hover:bg-primary-light text-white py-4 px-8 text-subtitle uppercase text-center transition-colors"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  )
}

