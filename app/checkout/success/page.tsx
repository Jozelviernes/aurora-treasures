'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import { useCartStore } from '@/lib/store/cartStore'
import { CheckCircle, ArrowRight } from 'lucide-react'

export default function CheckoutSuccessPage() {
  const clearCart = useCartStore((state) => state.clearCart)

  // Clear cart after successful payment
  useEffect(() => {
    clearCart()
  }, [clearCart])

  return (
    <div className="min-h-screen bg-cream flex items-center justify-center px-4">
      <div className="w-full max-w-md text-center">
        <div className="bg-white rounded-[24px] border border-forest-100 p-10">

          {/* Success icon */}
          <div className="w-16 h-16 rounded-full bg-forest-50 flex items-center justify-center mx-auto mb-4">
            <CheckCircle size={32} className="text-forest-600" />
          </div>

          <h1 className="font-display font-bold text-[28px] text-bark mb-2">
            Order Confirmed!
          </h1>
          <p className="font-body text-[14px] text-[#5A7060] leading-relaxed mb-6">
            Thank you for your order. Your payment was successful and
            your order is being processed by our vendors.
          </p>

          {/* Test mode notice */}
          <div className="px-4 py-3 bg-amber-50 border border-amber-100 rounded-[10px] mb-6">
            <p className="font-body text-[13px] text-amber-800">
              This was a test payment. No real money was charged.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <Link
              href="/products"
              className="inline-flex items-center justify-center gap-2 w-full bg-forest-600 text-cream font-body text-[14px] font-medium py-3 rounded-full hover:bg-forest-800 transition-colors"
            >
              Continue Shopping
              <ArrowRight size={15} />
            </Link>
            <Link
              href="/"
              className="inline-flex items-center justify-center w-full border border-forest-600 text-forest-600 font-body text-[14px] font-medium py-3 rounded-full hover:bg-forest-50 transition-colors"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}