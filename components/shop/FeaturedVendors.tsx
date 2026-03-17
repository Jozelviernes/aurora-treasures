import Link from 'next/link'
import { ArrowRight, MapPin, Package } from 'lucide-react'
import { vendors, products } from '@/data/dummy'

export default function FeaturedVendors() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-8">

        {/* Section Header */}
        <div className="flex items-end justify-between mb-10">
          <div className="flex flex-col gap-2">
            <span className="font-body text-[11px] font-medium uppercase tracking-widest text-amber-600">
              The Community
            </span>
            <h2 className="font-display font-bold text-[32px] leading-tight text-bark">
              Meet Our Vendors
            </h2>
          </div>
          <Link
            href="/vendors"
            className="hidden md:inline-flex items-center gap-1.5 font-body text-[13px] text-forest-600 hover:text-forest-800 underline underline-offset-4 transition-colors"
          >
            View all vendors
            <ArrowRight size={13} />
          </Link>
        </div>

        {/* Vendors Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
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
                {/* Vendor Avatar + Info */}
                <div className="flex items-center gap-4">
                  {/* Avatar placeholder */}
                  <div className={`
                    w-14 h-14 rounded-full flex items-center justify-center text-2xl flex-shrink-0
                    ${index % 2 === 0 ? 'bg-forest-50' : 'bg-amber-50'}
                  `}>
                    🌿
                  </div>

                  <div className="flex flex-col gap-1">
                    <h3 className="font-display font-semibold text-[16px] text-bark group-hover:text-forest-600 transition-colors">
                      {vendor.name}
                    </h3>
                    <div className="flex items-center gap-1">
                      <MapPin size={11} className="text-[#5A7060]" />
                      <span className="font-body text-[11px] text-[#5A7060]">
                        {vendor.town}, Aurora
                      </span>
                    </div>
                  </div>
                </div>

                {/* Description */}
                <p className="font-body text-[13px] text-[#5A7060] leading-relaxed line-clamp-2">
                  {vendor.description}
                </p>

                {/* Footer Row */}
                <div className="flex items-center justify-between pt-3 border-t border-forest-50">
                  <div className="flex items-center gap-1.5">
                    <Package size={13} className="text-forest-600" />
                    <span className="font-body text-[12px] text-[#5A7060]">
                      {vendorProducts.length} products
                    </span>
                  </div>

                  {/* Verified badge */}
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-forest-50 border border-forest-100 text-forest-600 font-body text-[10px] font-medium rounded-full">
                    ✓ Verified
                  </span>
                </div>
              </Link>
            )
          })}
        </div>

      </div>
    </section>
  )
}