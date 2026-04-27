'use client'

import { useState } from 'react'
import { useCartStore } from '@/lib/store/cartStore'
import Link from 'next/link'
import Image from 'next/image'
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight, Loader2 } from 'lucide-react'

export default function CartPage() {
  const { items, removeItem, updateQty, totalItems, totalPrice } = useCartStore()
  const [checkoutLoading, setCheckoutLoading] = useState(false)

  async function handleCheckout() {
    setCheckoutLoading(true)

    try {
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items }),
      })

      const data = await response.json()

      if (data.error) {
        alert(data.error)
        setCheckoutLoading(false)
        return
      }

      // Redirect to Stripe checkout page
      window.location.href = data.url

    } catch (error) {
      console.error('Checkout error:', error)
      setCheckoutLoading(false)
    }
  }

  // ── EMPTY CART ──
  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-cream flex items-center justify-center px-4">
        <div className="text-center">
          <div className="w-20 h-20 rounded-full bg-forest-50 flex items-center justify-center mx-auto mb-4">
            <ShoppingBag size={32} className="text-forest-600" />
          </div>
          <h1 className="font-display font-bold text-[28px] text-bark mb-2">
            Your cart is empty
          </h1>
          <p className="font-body text-[14px] text-[#5A7060] mb-6">
            Discover fresh products from Aurora Province vendors.
          </p>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 bg-forest-600 text-cream font-body text-[14px] font-medium px-6 py-3 rounded-full hover:bg-forest-800 transition-colors"
          >
            Browse Products
            <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-cream">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-8 py-10">

        {/* Header */}
        <div className="mb-8">
          <h1 className="font-display font-bold text-[32px] text-bark">
            Your Cart
          </h1>
          <p className="font-body text-[14px] text-[#5A7060] mt-1">
            {totalItems()} {totalItems() === 1 ? 'item' : 'items'}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* ── CART ITEMS ── */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            {items.map((item) => (
              <div
                key={item.product.id}
                className="bg-white rounded-[16px] border border-forest-100 p-4 flex gap-4"
              >
                {/* Product image */}
                <div className="relative w-24 h-24 rounded-[10px] bg-forest-50 flex items-center justify-center flex-shrink-0 overflow-hidden">
                  {item.product.image_url ? (
                    <Image
                      src={item.product.image_url}
                      alt={item.product.name}
                      fill
                      className="object-cover"
                    />
                  ) : (
                    <span className="text-3xl">
                      {item.product.category.icon}
                    </span>
                  )}
                </div>

                {/* Product info */}
                <div className="flex-1 flex flex-col gap-1">
                  <span className="font-body text-[10px] uppercase tracking-widest text-[#5A7060]">
                    {item.product.vendor.name}
                  </span>
                  <h3 className="font-display font-semibold text-[15px] text-bark leading-tight">
                    {item.product.name}
                  </h3>
                  <span className="font-body font-semibold text-[15px] text-forest-600">
                    ₱{item.product.price.toLocaleString()}
                  </span>
                </div>

                {/* Quantity controls + remove */}
                <div className="flex flex-col items-end justify-between gap-2">
                  <button
                    onClick={() => removeItem(item.product.id)}
                    className="text-[#A0B0A8] hover:text-[#A03010] transition-colors"
                  >
                    <Trash2 size={15} />
                  </button>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => updateQty(item.product.id, item.quantity - 1)}
                      className="w-7 h-7 rounded-full bg-forest-50 flex items-center justify-center hover:bg-forest-100 transition-colors"
                    >
                      <Minus size={12} className="text-forest-600" />
                    </button>
                    <span className="font-body font-medium text-[14px] text-bark w-6 text-center">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateQty(item.product.id, item.quantity + 1)}
                      className="w-7 h-7 rounded-full bg-forest-50 flex items-center justify-center hover:bg-forest-100 transition-colors"
                    >
                      <Plus size={12} className="text-forest-600" />
                    </button>
                  </div>

                  <span className="font-body text-[12px] text-[#5A7060]">
                    ₱{(item.product.price * item.quantity).toLocaleString()}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* ── ORDER SUMMARY ── */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-[16px] border border-forest-100 p-6 sticky top-24">
              <h2 className="font-display font-semibold text-[18px] text-bark mb-4">
                Order Summary
              </h2>

              <div className="flex flex-col gap-3 mb-4">
                {items.map((item) => (
                  <div key={item.product.id} className="flex items-center justify-between">
                    <span className="font-body text-[13px] text-[#5A7060] line-clamp-1 flex-1">
                      {item.product.name} × {item.quantity}
                    </span>
                    <span className="font-body text-[13px] text-bark ml-2">
                      ₱{(item.product.price * item.quantity).toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>

              <div className="border-t border-forest-100 pt-4 mb-6">
                <div className="flex items-center justify-between">
                  <span className="font-body font-medium text-[15px] text-bark">
                    Total
                  </span>
                  <span className="font-display font-bold text-[20px] text-forest-600">
                    ₱{totalPrice().toLocaleString()}
                  </span>
                </div>
              </div>

              {/* Checkout button — calls Stripe API */}
              <button
                onClick={handleCheckout}
                disabled={checkoutLoading}
                className="w-full bg-amber-600 text-white font-body text-[14px] font-medium py-3 rounded-full hover:bg-amber-800 transition-colors disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {checkoutLoading && <Loader2 size={15} className="animate-spin" />}
                {checkoutLoading ? 'Redirecting...' : 'Proceed to Checkout'}
                {!checkoutLoading && <ArrowRight size={15} />}
              </button>

              <Link
                href="/products"
                className="w-full mt-3 border border-forest-600 text-forest-600 font-body text-[14px] font-medium py-3 rounded-full hover:bg-forest-50 transition-colors flex items-center justify-center"
              >
                Continue Shopping
              </Link>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}