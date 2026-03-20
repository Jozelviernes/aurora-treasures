import Link from 'next/link'
import type { Metadata } from 'next'
import { categories, products } from '@/data/dummy'

// ─────────────────────────────────────────────
// SEO Metadata
// ─────────────────────────────────────────────
export const metadata: Metadata = {
  title: 'Categories',
  description: 'Browse products by category — organic produce, handmade crafts, specialty coffee, artisanal foods, and woven goods from Aurora Province.',
}

// ─────────────────────────────────────────────
// Page
// ─────────────────────────────────────────────
export default function CategoriesPage() {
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
            <span className="text-bark">Categories</span>
          </div>

          <h1 className="font-display font-bold text-[36px] text-bark">
            Browse by Category
          </h1>
          <p className="font-body text-[14px] text-[#5A7060] mt-1">
            {categories.length} categories of local Aurora Province products
          </p>
        </div>
      </div>

      {/* Categories Grid */}
      <div className="max-w-[1280px] mx-auto px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category, index) => {
            const categoryProducts = products.filter(
              (p) => p.category.slug === category.slug && p.is_active
            )

            return (
              <Link
                key={category.id}
                href={`/categories/${category.slug}`}
                className={`
                  group rounded-[16px] border p-8 flex flex-col gap-4
                  hover:-translate-y-1 hover:shadow-lg transition-all duration-200
                  ${index % 2 === 0
                    ? 'bg-forest-50 border-forest-100 hover:border-forest-200'
                    : 'bg-amber-50 border-amber-100 hover:border-amber-200'
                  }
                `}
              >
                {/* Icon */}
                <span className="text-5xl">{category.icon}</span>

                {/* Info */}
                <div className="flex flex-col gap-1">
                  <h2 className="font-display font-semibold text-[20px] text-bark group-hover:text-forest-600 transition-colors">
                    {category.name}
                  </h2>
                  <p className="font-body text-[13px] text-[#5A7060]">
                    {categoryProducts.length} products available
                  </p>
                </div>

                {/* Arrow */}
                <div className="flex items-center gap-1 font-body text-[13px] text-forest-600 group-hover:gap-2 transition-all">
                  Browse {category.name}
                  <span>→</span>
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </div>
  )
}