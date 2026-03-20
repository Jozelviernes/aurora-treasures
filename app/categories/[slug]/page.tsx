import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'
import { categories, getProductsByCategory } from '@/data/dummy'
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
  return categories.map((c) => ({ slug: c.slug }))
}

// ─────────────────────────────────────────────
// generateMetadata
// ─────────────────────────────────────────────
type Props = {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const category = categories.find((c) => c.slug === slug)

  if (!category) return { title: 'Category Not Found' }

  return {
    title: category.name,
    description: `Browse ${category.name} products from local vendors across Aurora Province.`,
    openGraph: {
      title: category.name,
      description: `Browse ${category.name} products from local vendors across Aurora Province.`,
      type: 'website',
    },
  }
}

// ─────────────────────────────────────────────
// Page
// ─────────────────────────────────────────────
export default async function CategoryDetailPage({ params }: Props) {
  const { slug } = await params
  const category = categories.find((c) => c.slug === slug)

  if (!category) notFound()

  const categoryProducts = getProductsByCategory(slug)

  return (
    <div className="min-h-screen bg-cream">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-8 py-10">

        {/* Breadcrumb */}
        <div className="flex items-center gap-2 font-body text-[12px] text-[#5A7060] mb-8">
          <Link href="/" className="hover:text-forest-600 transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link href="/categories" className="hover:text-forest-600 transition-colors">
            Categories
          </Link>
          <span>/</span>
          <span className="text-bark">{category.name}</span>
        </div>

        {/* Category Header */}
        <div className="bg-white rounded-[24px] border border-forest-100 p-8 mb-8 flex items-center gap-6">
          <span className="text-6xl">{category.icon}</span>
          <div className="flex flex-col gap-1">
            <h1 className="font-display font-bold text-[32px] text-bark">
              {category.name}
            </h1>
            <p className="font-body text-[14px] text-[#5A7060]">
              {categoryProducts.length} products in this category
            </p>
          </div>
        </div>

        {/* Products Grid */}
        {categoryProducts.length === 0 ? (
          <div className="bg-white rounded-[16px] border border-forest-100 p-12 text-center">
            <span className="text-5xl mb-4 block">{category.icon}</span>
            <h2 className="font-display font-semibold text-[20px] text-bark mb-2">
              No products yet
            </h2>
            <p className="font-body text-[14px] text-[#5A7060]">
              No products in this category yet. Check back soon.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {categoryProducts.map((product) => (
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
                  <span className="font-body text-[10px] uppercase tracking-widest text-[#5A7060]">
                    {product.vendor.name} · {product.vendor.town}
                  </span>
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
        )}

        {/* Back link */}
        <div className="mt-10">
          <Link
            href="/categories"
            className="inline-flex items-center gap-2 font-body text-[13px] text-[#5A7060] hover:text-forest-600 transition-colors"
          >
            <ArrowLeft size={14} />
            Back to all categories
          </Link>
        </div>

      </div>
    </div>
  )
}