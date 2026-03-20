import Link from 'next/link'
import type { Metadata } from 'next'
import { vendors, products } from '@/data/dummy'
import { MapPin, Package } from 'lucide-react'

// ─────────────────────────────────────────────
// SEO Metadata
// ─────────────────────────────────────────────
export const metadata: Metadata = {
  title: 'Our Vendors',
  description: 'Meet the local vendors, artisans, and farmers of Aurora Province behind Aurora Treasures.',
}

// ─────────────────────────────────────────────
// Page
// ─────────────────────────────────────────────
export default function VendorsPage() {
  return (
    <div className="min-h-screen bg-cream">

      {/* Page Header */}
      <div className="bg-white border-b border-forest-100">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-8 py-10">

          {/* Breadcrumb */}
          <div className="flex items-center gap-2 font-body text-[12px] text-[#5A7060] mb-3">
            <Link href="/" className="hover:text-forest-600 transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-bark">Vendors</span>
          </div>

          <h1 className="font-display font-bold text-[36px] text-bark">
            Our Vendors
          </h1>
          <p className="font-body text-[14px] text-[#5A7060] mt-1">
            {vendors.length} local vendors from across Aurora Province
          </p>
        </div>
      </div>

      {/* Vendors Grid */}
      <div className="max-w-[1280px] mx-auto px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {vendors.map((vendor, index) => {
            const vendorProducts = products.filter(
              (p) => p.vendor.id === vendor.id
            )

            return (
              <Link
                key={vendor.id}
                href={`/vendors/${vendor.slug}`}
                className="group bg-white rounded-[16px] border border-forest-100 p-6 flex flex-col gap-4 hover:-translate-y-1 hover:shadow-lg transition-all duration-200"
              >
                {/* Avatar + Info */}
                <div className="flex items-center gap-4">
                  <div className={`
                    w-16 h-16 rounded-full flex items-center justify-center text-2xl flex-shrink-0
                    ${index % 2 === 0 ? 'bg-forest-50' : 'bg-amber-50'}
                  `}>
                    🌿
                  </div>
                  <div className="flex flex-col gap-1">
                    <h2 className="font-display font-semibold text-[17px] text-bark group-hover:text-forest-600 transition-colors">
                      {vendor.name}
                    </h2>
                    <div className="flex items-center gap-1">
                      <MapPin size={11} className="text-[#5A7060]" />
                      <span className="font-body text-[12px] text-[#5A7060]">
                        {vendor.town}, Aurora
                      </span>
                    </div>
                  </div>
                </div>

                {/* Description */}
                <p className="font-body text-[13px] text-[#5A7060] leading-relaxed line-clamp-3">
                  {vendor.description}
                </p>

                {/* Footer */}
                <div className="flex items-center justify-between pt-3 border-t border-forest-50">
                  <div className="flex items-center gap-1.5">
                    <Package size={13} className="text-forest-600" />
                    <span className="font-body text-[12px] text-[#5A7060]">
                      {vendorProducts.length} products
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-forest-50 border border-forest-100 text-forest-600 font-body text-[10px] font-medium rounded-full">
                    ✓ Verified
                  </span>
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </div>
  )
}