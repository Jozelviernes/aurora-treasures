import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { products } from '@/data/dummy'
import type { Product, ProductBadge } from '@/types'

// ─────────────────────────────────────────────
// Badge styles map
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
// Product Card
// ─────────────────────────────────────────────
function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/products/${product.slug}`}
      className="group bg-white rounded-[16px] border border-forest-100 overflow-hidden hover:-translate-y-1 hover:shadow-lg transition-all duration-200"
    >
      {/* Image Area */}
      <div className="relative h-48 bg-forest-50 flex items-center justify-center">
        <span className="text-6xl">{product.category.icon}</span>

        {/* Badge */}
        {product.badge && (
          <div className="absolute top-3 left-3">
            <span className={`
              inline-flex items-center px-2.5 py-1 border font-body text-[10px]
              font-medium uppercase tracking-wider rounded-full
              ${badgeStyles[product.badge]}
            `}>
              {product.badge}
            </span>
          </div>
        )}
      </div>

      {/* Card Content */}
      <div className="p-4 flex flex-col gap-2">
        {/* Vendor */}
        <span className="font-body text-[10px] uppercase tracking-widest text-[#5A7060]">
          {product.vendor.name} · {product.vendor.town}
        </span>

        {/* Product Name */}
        <h3 className="font-display font-semibold text-[15px] leading-tight text-bark group-hover:text-forest-600 transition-colors">
          {product.name}
        </h3>

        {/* Description */}
        <p className="font-body text-[12px] text-[#5A7060] leading-relaxed line-clamp-2">
          {product.description}
        </p>

        {/* Price Row */}
        <div className="flex items-center justify-between pt-2 mt-auto border-t border-forest-50">
          <span className="font-body font-semibold text-[16px] text-forest-600">
            ₱{product.price.toLocaleString()}
          </span>
          <span className="font-body text-[11px] text-[#5A7060]">
            {product.stock} in stock
          </span>
        </div>
      </div>
    </Link>
  )
}

// ─────────────────────────────────────────────
// Section
// ─────────────────────────────────────────────
export default function FeaturedProducts() {
  const featured = products.filter((p) => p.is_active).slice(0, 4)

  return (
    <section className="py-16 bg-cream">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-8">

        {/* Section Header */}
        <div className="flex items-end justify-between mb-10">
          <div className="flex flex-col gap-2">
            <span className="font-body text-[11px] font-medium uppercase tracking-widest text-amber-600">
              Handpicked for You
            </span>
            <h2 className="font-display font-bold text-[32px] leading-tight text-bark">
              Featured Products
            </h2>
          </div>
          <Link
            href="/products"
            className="hidden md:inline-flex items-center gap-1.5 font-body text-[13px] text-forest-600 hover:text-forest-800 underline underline-offset-4 transition-colors"
          >
            View all products
            <ArrowRight size={13} />
          </Link>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* Mobile view all */}
        <div className="mt-8 flex justify-center md:hidden">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 border border-forest-600 text-forest-600 font-body text-[13px] font-medium px-5 py-3 rounded-full hover:bg-forest-50 transition-colors"
          >
            View all products
            <ArrowRight size={13} />
          </Link>
        </div>

      </div>
    </section>
  )
}