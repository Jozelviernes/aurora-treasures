import Link from 'next/link'
import type { Category, Product } from '@/types'

type Props = {
  categories: Category[]
  products: Product[]
}

export default function CategoriesSection({ categories, products }: Props) {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-8">

        {/* Section Header */}
        <div className="flex items-end justify-between mb-10">
          <div className="flex flex-col gap-2">
            <span className="font-body text-[11px] font-medium uppercase tracking-widest text-amber-600">
              Browse by Type
            </span>
            <h2 className="font-display font-bold text-[32px] leading-tight text-bark">
              Shop by Category
            </h2>
          </div>
          <Link
            href="/categories"
            className="hidden md:inline-flex font-body text-[13px] text-forest-600 hover:text-forest-800 underline underline-offset-4 transition-colors"
          >
            View all categories
          </Link>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {categories.map((category, index) => {
            const count = products.filter(
              (p) => p.category.slug === category.slug
            ).length

            return (
              <Link
                key={category.id}
                href={`/categories/${category.slug}`}
                className={`
                  group flex flex-col items-center gap-3 p-6 rounded-[16px] border
                  hover:-translate-y-1 transition-all duration-200 cursor-pointer
                  ${index % 2 === 0
                    ? 'bg-forest-50 border-forest-100 hover:border-forest-200'
                    : 'bg-amber-50 border-amber-100 hover:border-amber-200'
                  }
                `}
              >
                <span className="text-4xl">{category.icon}</span>
                <span className="font-body font-medium text-[13px] text-bark text-center group-hover:text-forest-600 transition-colors">
                  {category.name}
                </span>
                <span className="font-body text-[11px] text-[#5A7060]">
                  {count} products
                </span>
              </Link>
            )
          })}
        </div>

      </div>
    </section>
  )
}