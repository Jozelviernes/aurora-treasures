import Link from 'next/link'
import type { Metadata } from 'next'
import { getProducts, getCategories } from '@/lib/supabase/queries'
import type { ProductBadge } from '@/types'
import { ArrowRight } from 'lucide-react'
import Image from 'next/image'

export const metadata: Metadata = {
  title: 'All Products',
  description: 'Browse all handmade crafts, organic produce, specialty coffee, and artisanal products from local vendors across Aurora Province.',
}

const badgeStyles: Record<ProductBadge, string> = {
  organic:  'bg-forest-50 text-forest-600 border-forest-100',
  local:    'bg-amber-50 text-amber-800 border-amber-100',
  handmade: 'bg-river-light text-river-dark border-river',
  new:      'bg-[#F5F5F0] text-[#5A6060] border-[#D0D0C8]',
  sale:     'bg-[#FEF0E8] text-[#A03010] border-[#F0B898]',
  featured: 'bg-forest-600 text-cream border-forest-600',
}

// ← add searchParams prop
type Props = {
  searchParams: Promise<{ category?: string; badge?: ProductBadge }>
}

export default async function ProductsPage({ searchParams }: Props) {
  const { category, badge } = await searchParams

  // fetch categories always
  // fetch products based on whether a category is selected
  
  const [allProducts, categories] = await Promise.all([
    getProducts(),
    getCategories(),
  ])

  // filter by category if selected
  const activeProducts = allProducts.filter((product) => {
    const matchesCategory = category ? product.category.slug === category : true
    const matchesBadge = badge ? product.badge === badge : true

    return matchesCategory && matchesBadge
  })

  return (
    <div className="min-h-screen bg-cream">

      {/* Page Header */}
      <div className="bg-white border-b border-forest-100">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-8 py-10">
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2 font-body text-[12px] text-[#5A7060]">
              <Link href="/" className="hover:text-forest-600 transition-colors">
                Home
              </Link>
              <span>/</span>
              <span className="text-bark">Products</span>
            </div>
            <div className="flex items-end justify-between">
              <div>
                <h1 className="font-display font-bold text-[36px] text-bark">
                  All Products
                </h1>
                <p className="font-body text-[14px] text-[#5A7060] mt-1">
                  {activeProducts.length} products from Aurora Province
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-[1280px] mx-auto px-6 lg:px-8 py-10">
        <div className="flex flex-col lg:flex-row gap-8">

          {/* Sidebar */}
          <aside className="w-full lg:w-56 flex-shrink-0">
            <div className="bg-white rounded-[16px] border border-forest-100 p-5 sticky top-24">
              <h3 className="font-body text-[11px] font-medium uppercase tracking-widest text-[#5A7060] mb-4">
                Categories
              </h3>
              <ul className="flex flex-col gap-1">
                <li>
                  <Link
                    href="/products"
                    className={`
                      flex items-center justify-between px-3 py-2 rounded-[8px]
                      font-body text-[13px] transition-colors
                      ${!category
                        ? 'bg-forest-50 text-forest-600 font-medium'
                        : 'text-[#5A7060] hover:bg-forest-50 hover:text-forest-600'
                      }
                    `}
                  >
                    All Products
                    <span className="text-[11px]">{allProducts.length}</span>
                  </Link>
                </li>
                {categories.map((cat) => {
                  const count = allProducts.filter(
                    (p) => p.category.slug === cat.slug
                  ).length
                  const isActive = category === cat.slug

                  return (
                    <li key={cat.id}>
                      <Link
                        href={`/products?category=${cat.slug}`}
                        className={`
                          flex items-center justify-between px-3 py-2 rounded-[8px]
                          font-body text-[13px] transition-colors
                          ${isActive
                            ? 'bg-forest-50 text-forest-600 font-medium'
                            : 'text-[#5A7060] hover:bg-forest-50 hover:text-forest-600'
                          }
                        `}
                      >
                        <span className="flex items-center gap-2">
                          {cat.icon}
                          {cat.name}
                        </span>
                        <span className="text-[11px]">{count}</span>
                      </Link>
                    </li>
                  )
                })}
              </ul>
            </div>
          </aside>

          {/* Products Grid */}
          <div className="flex-1">
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {activeProducts.map((product) => (
                <Link
                  key={product.id}
                  href={`/products/${product.slug}`}
                  className="group bg-white rounded-[16px] border border-forest-100 overflow-hidden hover:-translate-y-1 hover:shadow-lg transition-all duration-200"
                >
                {/* Image Area */}
<div className="relative h-48 bg-forest-50 flex items-center justify-center overflow-hidden">
  {product.image_url ? (
    <Image
      src={product.image_url}
      alt={product.name}
      fill
      className="object-cover"
    />
  ) : (
    <span className="text-6xl">{product.category.icon}</span>
  )}
  {product.badge && (
    <div className="absolute top-3 left-3 z-10">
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

                  <div className="p-4 flex flex-col gap-2">
                    <span className="font-body text-[10px] uppercase tracking-widest text-[#5A7060]">
                      {product.vendor.name} · {product.vendor.town}
                    </span>
                    <h2 className="font-display font-semibold text-[15px] leading-tight text-bark group-hover:text-forest-600 transition-colors">
                      {product.name}
                    </h2>
                    <p className="font-body text-[12px] text-[#5A7060] leading-relaxed line-clamp-2">
                      {product.description}
                    </p>
                    <div className="flex items-center justify-between pt-2 mt-auto border-t border-forest-50">
                      <span className="font-body font-semibold text-[16px] text-forest-600">
                        ₱{product.price.toLocaleString()}
                      </span>
                      <span className="inline-flex items-center gap-1 font-body text-[12px] text-forest-600 group-hover:gap-2 transition-all">
                        View
                        <ArrowRight size={12} />
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}
