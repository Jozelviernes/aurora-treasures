import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, MapPin, Package, Store } from 'lucide-react'
import { getProductBySlug, getProductSlugs } from '@/lib/supabase/queries'
import type { ProductBadge } from '@/types'
import Image from 'next/image'
import AddToCart from '@/components/shop/AddToCart'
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
// Fetches all product slugs from Supabase at build time
// Uses public client — no cookies needed
// ─────────────────────────────────────────────
export async function generateStaticParams() {
  const slugs = await getProductSlugs()
  return slugs.map((p) => ({ slug: p.slug }))
}

// ─────────────────────────────────────────────
// generateMetadata — dynamic SEO per product
// ─────────────────────────────────────────────
type Props = {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const product = await getProductBySlug(slug)

  if (!product) {
    return { title: 'Product Not Found' }
  }

  return {
    title: product.name,
    description: product.description,
    openGraph: {
      title: product.name,
      description: product.description,
      type: 'website',
    },
  }
}

// ─────────────────────────────────────────────
// Page
// ─────────────────────────────────────────────
export default async function ProductDetailPage({ params }: Props) {
  const { slug } = await params
  const product = await getProductBySlug(slug)

  if (!product) notFound()

  return (
    <div className="min-h-screen bg-cream">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-8 py-10">

        {/* Breadcrumb */}
        <div className="flex items-center gap-2 font-body text-[12px] text-[#5A7060] mb-8">
          <Link href="/" className="hover:text-forest-600 transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link href="/products" className="hover:text-forest-600 transition-colors">
            Products
          </Link>
          <span>/</span>
          <span className="text-bark">{product.name}</span>
        </div>

        {/* Product Detail */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

          {/* Left — Image */}
          <div className="flex flex-col gap-4">
            <div className="relative bg-white rounded-[24px] border border-forest-100 h-96 flex items-center justify-center overflow-hidden">
    {product.image_url ? (
      <Image
        src={product.image_url}
        alt={product.name}
        fill
        className="object-cover"
      />
    ) : (
      <span className="text-9xl">{product.category.icon}</span>
    )}
  </div>
            {/* Vendor Card */}
            <Link
              href={`/vendors/${product.vendor.slug}`}
              className="group bg-white rounded-[16px] border border-forest-100 p-4 flex items-center gap-4 hover:border-forest-200 transition-colors"
            >
              <div className="w-12 h-12 rounded-full bg-forest-50 flex items-center justify-center text-xl flex-shrink-0">
                🌿
              </div>
              <div className="flex flex-col gap-0.5 flex-1">
                <span className="font-body text-[10px] uppercase tracking-widest text-[#5A7060]">
                  Sold by
                </span>
                <span className="font-display font-semibold text-[15px] text-bark group-hover:text-forest-600 transition-colors">
                  {product.vendor.name}
                </span>
                <div className="flex items-center gap-1">
                  <MapPin size={11} className="text-[#5A7060]" />
                  <span className="font-body text-[11px] text-[#5A7060]">
                    {product.vendor.town}, Aurora
                  </span>
                </div>
              </div>
              <Store size={16} className="text-[#5A7060] group-hover:text-forest-600 transition-colors" />
            </Link>
          </div>

          {/* Right — Product Info */}
          <div className="flex flex-col gap-6">

            {/* Badge + Category */}
            <div className="flex items-center gap-2">
              {product.badge && (
                <span className={`
                  inline-flex items-center px-2.5 py-1 border font-body
                  text-[10px] font-medium uppercase tracking-wider rounded-full
                  ${badgeStyles[product.badge]}
                `}>
                  {product.badge}
                </span>
              )}
              <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-white border border-forest-100 font-body text-[10px] text-[#5A7060] rounded-full">
                {product.category.icon}
                {product.category.name}
              </span>
            </div>

            {/* Product Name */}
            <h1 className="font-display font-bold text-[32px] lg:text-[38px] leading-tight text-bark">
              {product.name}
            </h1>

            {/* Price */}
            <div className="flex items-baseline gap-2">
              <span className="font-body font-bold text-[32px] text-forest-600">
                ₱{product.price.toLocaleString()}
              </span>
              <span className="font-body text-[13px] text-[#5A7060]">
                per unit
              </span>
            </div>

            {/* Description */}
            <p className="font-body text-[15px] text-[#5A7060] leading-relaxed">
              {product.description}
            </p>

            {/* Stock */}
            <div className="flex items-center gap-2">
              <Package size={14} className="text-forest-600" />
              <span className="font-body text-[13px] text-[#5A7060]">
                <span className="text-forest-600 font-medium">
                  {product.stock} in stock
                </span>
                {' '}— order soon
              </span>
            </div>

            {/* Divider */}
            <div className="border-t border-forest-100" />

            {/* CTA Buttons */}
            <div className="flex flex-col gap-3">
             <AddToCart product={product} />
              <button className="w-full border border-forest-600 text-forest-600 font-body text-[14px] font-medium py-4 rounded-full hover:bg-forest-50 transition-colors">
                Save for Later
              </button>
            </div>

            {/* Back link */}
            <Link
              href="/products"
              className="inline-flex items-center gap-2 font-body text-[13px] text-[#5A7060] hover:text-forest-600 transition-colors"
            >
              <ArrowLeft size={14} />
              Back to all products
            </Link>

          </div>
        </div>
      </div>
    </div>
  )
}