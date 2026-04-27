import Link from 'next/link'
import { XCircle, ArrowLeft } from 'lucide-react'

export default function CheckoutCancelPage() {
  return (
    <div className="min-h-screen bg-cream flex items-center justify-center px-4">
      <div className="w-full max-w-md text-center">
        <div className="bg-white rounded-[24px] border border-forest-100 p-10">

          {/* Cancel icon */}
          <div className="w-16 h-16 rounded-full bg-[#FEF0E8] flex items-center justify-center mx-auto mb-4">
            <XCircle size={32} className="text-[#A03010]" />
          </div>

          <h1 className="font-display font-bold text-[28px] text-bark mb-2">
            Payment Cancelled
          </h1>
          <p className="font-body text-[14px] text-[#5A7060] leading-relaxed mb-6">
            Your payment was cancelled. Your cart items are still saved.
          </p>

          <div className="flex flex-col gap-3">
            <Link
              href="/cart"
              className="inline-flex items-center justify-center gap-2 w-full bg-forest-600 text-cream font-body text-[14px] font-medium py-3 rounded-full hover:bg-forest-800 transition-colors"
            >
              <ArrowLeft size={15} />
              Back to Cart
            </Link>
            <Link
              href="/products"
              className="inline-flex items-center justify-center w-full border border-forest-600 text-forest-600 font-body text-[14px] font-medium py-3 rounded-full hover:bg-forest-50 transition-colors"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}