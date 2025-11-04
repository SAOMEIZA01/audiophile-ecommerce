'use client'

import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { useCart } from '@/contexts/CartContext'
import Link from 'next/link'

export default function CheckoutPage() {
  const router = useRouter()
  const { items, total, clearCart } = useCart()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    zip: '',
    city: '',
    country: '',
    paymentMethod: 'e-money',
    eMoneyNumber: '',
    eMoneyPIN: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    clearCart()
    router.push('/checkout/success')
  }

  const shipping = 50
  const vat = Math.round(total * 0.2)
  const grandTotal = total + shipping + vat

  if (items.length === 0) {
    return (
      <div className="bg-gray-lighter min-h-screen py-24">
        <div className="max-w-container mx-auto container-padding">
          <div className="text-center">
            <h1 className="text-h1 mb-8">Your cart is empty</h1>
            <Link
              href="/"
              className="inline-block bg-primary hover:bg-primary-light px-8 py-4 text-white text-subtitle uppercase transition-colors"
            >
              Go Shopping
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-gray-lighter min-h-screen py-8 md:py-16">
      <div className="max-w-container mx-auto container-padding">
        <Link
          href="/"
          className="inline-block text-body text-black/50 hover:text-primary mb-8 transition-colors"
        >
          Go Back
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-32">
          {/* Checkout Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg p-6 md:p-8 mb-6">
              <h1 className="text-h3 mb-8">Checkout</h1>

              <form onSubmit={handleSubmit} className="space-y-8">
                {/* Billing Details */}
                <div>
                  <h2 className="text-subtitle text-primary mb-6">Billing Details</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-subtitle mb-2">
                        Name
                      </label>
                      <input
                        type="text"
                        id="name"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-6 py-4 border border-gray-light rounded-lg text-body focus:outline-none focus:border-primary"
                        placeholder="Alexei Ward"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-subtitle mb-2">
                        Email Address
                      </label>
                      <input
                        type="email"
                        id="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-6 py-4 border border-gray-light rounded-lg text-body focus:outline-none focus:border-primary"
                        placeholder="alexei@mail.com"
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-subtitle mb-2">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-6 py-4 border border-gray-light rounded-lg text-body focus:outline-none focus:border-primary"
                        placeholder="+1 202-555-0136"
                      />
                    </div>
                  </div>
                </div>

                {/* Shipping Info */}
                <div>
                  <h2 className="text-subtitle text-primary mb-6">Shipping Info</h2>
                  <div className="space-y-6">
                    <div>
                      <label htmlFor="address" className="block text-subtitle mb-2">
                        Your Address
                      </label>
                      <input
                        type="text"
                        id="address"
                        required
                        value={formData.address}
                        onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                        className="w-full px-6 py-4 border border-gray-light rounded-lg text-body focus:outline-none focus:border-primary"
                        placeholder="1137 Williams Avenue"
                      />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div>
                        <label htmlFor="zip" className="block text-subtitle mb-2">
                          ZIP Code
                        </label>
                        <input
                          type="text"
                          id="zip"
                          required
                          value={formData.zip}
                          onChange={(e) => setFormData({ ...formData, zip: e.target.value })}
                          className="w-full px-6 py-4 border border-gray-light rounded-lg text-body focus:outline-none focus:border-primary"
                          placeholder="10001"
                        />
                      </div>
                      <div>
                        <label htmlFor="city" className="block text-subtitle mb-2">
                          City
                        </label>
                        <input
                          type="text"
                          id="city"
                          required
                          value={formData.city}
                          onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                          className="w-full px-6 py-4 border border-gray-light rounded-lg text-body focus:outline-none focus:border-primary"
                          placeholder="New York"
                        />
                      </div>
                      <div>
                        <label htmlFor="country" className="block text-subtitle mb-2">
                          Country
                        </label>
                        <input
                          type="text"
                          id="country"
                          required
                          value={formData.country}
                          onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                          className="w-full px-6 py-4 border border-gray-light rounded-lg text-body focus:outline-none focus:border-primary"
                          placeholder="United States"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Payment Details */}
                <div>
                  <h2 className="text-subtitle text-primary mb-6">Payment Details</h2>
                  <div className="space-y-6">
                    <div>
                      <label className="block text-subtitle mb-4">Payment Method</label>
                      <div className="space-y-4">
                        <label className="flex items-center p-4 border border-gray-light rounded-lg cursor-pointer hover:border-primary transition-colors">
                          <input
                            type="radio"
                            name="paymentMethod"
                            value="e-money"
                            checked={formData.paymentMethod === 'e-money'}
                            onChange={(e) => setFormData({ ...formData, paymentMethod: e.target.value })}
                            className="mr-4"
                          />
                          <span className="text-subtitle">e-Money</span>
                        </label>
                        <label className="flex items-center p-4 border border-gray-light rounded-lg cursor-pointer hover:border-primary transition-colors">
                          <input
                            type="radio"
                            name="paymentMethod"
                            value="cash"
                            checked={formData.paymentMethod === 'cash'}
                            onChange={(e) => setFormData({ ...formData, paymentMethod: e.target.value })}
                            className="mr-4"
                          />
                          <span className="text-subtitle">Cash on Delivery</span>
                        </label>
                      </div>
                    </div>

                    {formData.paymentMethod === 'e-money' && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label htmlFor="eMoneyNumber" className="block text-subtitle mb-2">
                            e-Money Number
                          </label>
                          <input
                            type="text"
                            id="eMoneyNumber"
                            required={formData.paymentMethod === 'e-money'}
                            value={formData.eMoneyNumber}
                            onChange={(e) => setFormData({ ...formData, eMoneyNumber: e.target.value })}
                            className="w-full px-6 py-4 border border-gray-light rounded-lg text-body focus:outline-none focus:border-primary"
                            placeholder="238521993"
                          />
                        </div>
                        <div>
                          <label htmlFor="eMoneyPIN" className="block text-subtitle mb-2">
                            e-Money PIN
                          </label>
                          <input
                            type="text"
                            id="eMoneyPIN"
                            required={formData.paymentMethod === 'e-money'}
                            value={formData.eMoneyPIN}
                            onChange={(e) => setFormData({ ...formData, eMoneyPIN: e.target.value })}
                            className="w-full px-6 py-4 border border-gray-light rounded-lg text-body focus:outline-none focus:border-primary"
                            placeholder="6891"
                          />
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </form>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg p-6 md:p-8 sticky top-8">
              <h2 className="text-h6 mb-8">Summary</h2>
              <div className="space-y-6 mb-8">
                {items.map((item) => (
                  <div key={item.product.id} className="flex items-center gap-4">
                    <div className="relative w-16 h-16 bg-gray-light rounded-lg overflow-hidden flex-shrink-0">
                      {/* Product image placeholder */}
                      <div className="absolute inset-0 flex items-center justify-center text-xs text-black/20">
                        IMG
                      </div>
                    </div>
                    <div className="flex-1">
                      <p className="text-subtitle font-bold">{item.product.name}</p>
                      <p className="text-body text-black/50">${item.product.price.toLocaleString()}</p>
                    </div>
                    <p className="text-body text-black/50">x{item.quantity}</p>
                  </div>
                ))}
              </div>

              <div className="space-y-4 mb-8">
                <div className="flex justify-between">
                  <span className="text-body text-black/50 uppercase">Total</span>
                  <span className="text-body font-bold">${total.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-body text-black/50 uppercase">Shipping</span>
                  <span className="text-body font-bold">${shipping}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-body text-black/50 uppercase">VAT (included)</span>
                  <span className="text-body font-bold">${vat.toLocaleString()}</span>
                </div>
                <div className="flex justify-between pt-4 border-t border-gray-light">
                  <span className="text-body text-black/50 uppercase">Grand Total</span>
                  <span className="text-h6 text-primary">${grandTotal.toLocaleString()}</span>
                </div>
              </div>

              <button
                onClick={handleSubmit}
                className="w-full bg-primary hover:bg-primary-light text-white py-4 px-8 text-subtitle uppercase transition-colors"
              >
                Continue & Pay
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}






