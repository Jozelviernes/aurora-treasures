import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { MapPin, Package, ArrowLeft } from 'lucide-react'
import { getVendorBySlug, getProductsByVendor, vendors } from '@/data/dummy'
import type { ProductBadge } from '@/types'

// ─────────────────────────────────────────────
// Badge styles
// ─────────────────────────────────────────────
const badgeStyles: Record<ProductBadge, string> = {
  organic:  'bg-forest-50 text-forest-600 border-forest-100',
  local:    'bg-amber-50 text-amber-800 border-amber-100',
  handmade: 'bg-river-light text-river-dark border-river',
  new:      'bg-[#F5F5F0] text-[#5A6060] border-[#D0D0C8]',
  sale:     'bg-[#FEF0E8] text-[#A03010] border-[#F0B898]',
  featured: 'bg-forest-600 text-cream border-forest-600',
}

// ─────────────────────────────────────────────
// generateStaticParams
// ─────────────────────────────────────────────
export function generateStaticParams() {
  return vendors.map((v) => ({ slug: v.slug }))
}

// ─────────────────────────────────────────────
// generateMetadata
// ─────────────────────────────────────────────
type Props = {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const vendor = getVendorBySlug(slug)

  if (!vendor) return { title: 'Vendor Not Found' }

  return {
    title: vendor.name,
    description: vendor.description,
    openGraph: {
      title: vendor.name,
      description: vendor.description,
      type: 'website',
    },
  }
}

// ─────────────────────────────────────────────
// Page
// ─────────────────────────────────────────────
export default async function VendorDetailPage({ params }: Props) {
  const { slug } = await params
  const vendor = getVendorBySlug(slug)

  if (!vendor) notFound()

  const vendorProducts = getProductsByVendor(slug)

  return (
    <div className="min-h-screen bg-cream">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-8 py-10">

        {/* Breadcrumb */}
        <div className="flex items-center gap-2 font-body text-[12px] text-[#5A7060] mb-8">
          <Link href="/" className="hover:text-forest-600 transition-colors">Home</Link>
          <span>/</span>
          <Link href="/vendors" className="hover:text-forest-600 transition-colors">Vendors</Link>
          <span>/</span>
          <span className="text-bark">{vendor.name}</span>
        </div>

        {/* Vendor Header */}
        <div className="bg-white rounded-[24px] border border-forest-100 p-8 mb-8">
          <div className="flex flex-col md:flex-row gap-6 items-start">

            {/* Avatar */}
            <div className="w-20 h-20 rounded-full bg-forest-50 flex items-center justify-center text-3xl flex-shrink-0">
              🌿
            </div>

            {/* Info */}
            <div className="flex flex-col gap-3 flex-1">
              <div className="flex flex-wrap items-center gap-3">
                <h1 className="font-display font-bold text-[28px] text-bark">
                  {vendor.name}
                </h1>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-forest-50 border border-forest-100 text-forest-600 font-body text-[10px] font-medium rounded-full">
                  ✓ Verified Vendor
                </span>
              </div>

              <div className="flex items-center gap-1">
                <MapPin size={13} className="text-[#5A7060]" />
                <span className="font-body text-[13px] text-[#5A7060]">
                  {vendor.town}, Aurora Province
                </span>
              </div>

              <p className="font-body text-[14px] text-[#5A7060] leading-relaxed max-w-2xl">
                {vendor.description}
              </p>

              <div className="flex items-center gap-1.5 pt-1">
                <Package size={14} className="text-forest-600" />
                <span className="font-body text-[13px] text-forest-600 font-medium">
                  {vendorProducts.length} products available
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Vendor Products */}
        <h2 className="font-display font-bold text-[24px] text-bark mb-6">
          Products by {vendor.name}
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {vendorProducts.map((product) => (
            <Link
              key={product.id}
              href={`/products/${product.slug}`}
              className="group bg-white rounded-[16px] border border-forest-100 overflow-hidden hover:-translate-y-1 hover:shadow-lg transition-all duration-200"
            >
              {/* Image */}
              <div className="relative h-44 bg-forest-50 flex items-center justify-center">
                <span className="text-6xl">{product.category.icon}</span>
                {product.badge && (
                  <div className="absolute top-3 left-3">
                    <span className={`
                      inline-flex items-center px-2.5 py-1 border font-body
                      text-[10px] font-medium uppercase tracking-wider rounded-full
                      ${badgeStyles[product.badge]}
                    `}>
                      {product.badge}
                    </span>
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="p-4 flex flex-col gap-2">
                <h3 className="font-display font-semibold text-[15px] leading-tight text-bark group-hover:text-forest-600 transition-colors">
                  {product.name}
                </h3>
                <p className="font-body text-[12px] text-[#5A7060] line-clamp-2 leading-relaxed">
                  {product.description}
                </p>
                <div className="flex items-center justify-between pt-2 border-t border-forest-50">
                  <span className="font-body font-semibold text-[16px] text-forest-600">
                    ₱{product.price.toLocaleString()}
                  </span>
                  <span className="font-body text-[11px] text-[#5A7060]">
                    {product.stock} in stock
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Back link */}
        <div className="mt-10">
          <Link
            href="/vendors"
            className="inline-flex items-center gap-2 font-body text-[13px] text-[#5A7060] hover:text-forest-600 transition-colors"
          >
            <ArrowLeft size={14} />
            Back to all vendors
          </Link>
        </div>

      </div>
    </div>
  )
}
