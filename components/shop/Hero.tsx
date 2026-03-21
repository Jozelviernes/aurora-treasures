import Link from 'next/link'
import { ArrowRight, ShoppingBag, Store, Star } from 'lucide-react'
import type { Product, Vendor, Category } from '@/types'

type Props = {
  products: Product[]
  vendors: Vendor[]
  categories: Category[]
}

export default function Hero({ products, vendors, categories }: Props) {
  const featured = products[0]

   const stats = [
    { label: 'Local Vendors',   value: vendors.length },
    { label: 'Products',        value: products.length },
    { label: 'Towns in Aurora', value: 3 },
    { label: 'Categories',      value: categories.length },
  ]
  return (
   <section
  style={{
    background: 'linear-gradient(135deg, #F0F4EC 0%, #FAFAF7 50%, #FDF6EC 100%)',
  }}
  className="relative overflow-hidden min-h-screen flex items-center"
>
      <div className="max-w-[1280px] mx-auto px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          {/* Left — Text Content */}
          <div className="flex flex-col gap-6">

            {/* Eyebrow Tag */}
            <div className="w-fit">
              <span className="inline-flex items-center gap-2 px-3 py-1 bg-white border border-forest-100 rounded-full font-body text-[11px] font-medium text-forest-600 uppercase tracking-widest">
                <span className="w-1.5 h-1.5 rounded-full bg-forest-400 inline-block" />
                Aurora Province, Philippines
              </span>
            </div>

            {/* Headline */}
            <div className="flex flex-col gap-3">
              <h1 className="font-display font-bold text-[42px] lg:text-[52px] leading-[1.1] text-bark">
                Fresh from the{' '}
                <span className="text-forest-600">heart of</span>{' '}
                <span className="text-amber-600 italic">Aurora</span>
              </h1>
              <p className="font-body font-light text-[16px] leading-relaxed text-[#5A7060] max-w-md">
                Discover handmade crafts, organic produce, specialty coffee,
                and artisanal products from local vendors across Aurora Province.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex items-center gap-3 flex-wrap">
              <Link
                href="/products"
                className="inline-flex items-center gap-2 bg-forest-600 text-cream font-body text-[13px] font-medium px-5 py-3 rounded-full hover:bg-forest-800 transition-colors"
              >
                <ShoppingBag size={15} />
                Shop Now
                <ArrowRight size={15} />
              </Link>
              <Link
                href="/vendors"
                className="inline-flex items-center gap-2 border border-forest-600 text-forest-600 font-body text-[13px] font-medium px-5 py-3 rounded-full hover:bg-forest-50 transition-colors"
              >
                <Store size={15} />
                Meet the Vendors
              </Link>
            </div>

            {/* Stats Row */}
            <div className="flex items-center gap-6 pt-4 border-t border-[#C8D8C0]">
              {stats.map((stat, index) => (
                <div key={index} className="flex flex-col gap-0.5">
                  <span className="font-display font-bold text-[22px] text-forest-600">
                    {stat.value}+
                  </span>
                  <span className="font-body text-[11px] text-[#5A7060] uppercase tracking-wide">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right — Featured Product Card */}
          <div className="hidden lg:flex items-center justify-center">
            <div className="relative w-[320px]">

              {/* Decorative background blob */}
              <div
                className="absolute inset-0 rounded-[24px] bg-forest-50 -rotate-3 scale-105"
              />

              {/* Main Card */}
              <div className="relative bg-white rounded-[24px] border border-forest-100 overflow-hidden">

                {/* Image Area */}
                <div className="bg-forest-50 h-52 flex items-center justify-center relative">
                  <span className="text-7xl">{featured.category.icon}</span>

                  {/* Badge */}
                  <div className="absolute top-3 left-3">
                    <span className="inline-flex items-center px-2.5 py-1 bg-forest-600 text-cream font-body text-[10px] font-medium uppercase tracking-wider rounded-full">
                      {featured.badge}
                    </span>
                  </div>

                  {/* Featured label */}
                  <div className="absolute top-3 right-3">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-white border border-amber-200 text-amber-600 font-body text-[10px] font-medium rounded-full">
                      <Star size={10} fill="currentColor" />
                      Featured
                    </span>
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-5 flex flex-col gap-3">

                  {/* Vendor */}
                  <span className="font-body text-[10px] uppercase tracking-widest text-[#5A7060]">
                    {featured.vendor.name} · {featured.vendor.town}
                  </span>

                  {/* Product Name */}
                  <h3 className="font-display font-semibold text-[17px] leading-tight text-bark">
                    {featured.name}
                  </h3>

                  {/* Description */}
                  <p className="font-body text-[12px] text-[#5A7060] leading-relaxed line-clamp-2">
                    {featured.description}
                  </p>

                  {/* Price + CTA */}
                  <div className="flex items-center justify-between pt-2 border-t border-forest-50">
                    <span className="font-body font-semibold text-[18px] text-forest-600">
                      ₱{featured.price.toLocaleString()}
                    </span>
                    <Link
                      href={`/products/${featured.slug}`}
                      className="inline-flex items-center gap-1.5 bg-amber-600 text-white font-body text-[12px] font-medium px-4 py-2 rounded-full hover:bg-amber-800 transition-colors"
                    >
                      View Product
                      <ArrowRight size={12} />
                    </Link>
                  </div>
                </div>
              </div>

              {/* Floating vendor badge */}
              <div className="absolute -bottom-4 -left-4 bg-white border border-forest-100 rounded-[12px] px-3 py-2 flex items-center gap-2">
                <div className="w-7 h-7 rounded-full bg-forest-50 flex items-center justify-center text-sm">
                  🌿
                </div>
                <div className="flex flex-col">
                  <span className="font-body text-[10px] font-medium text-bark">
                    {featured.vendor.name}
                  </span>
                  <span className="font-body text-[9px] text-[#5A7060]">
                    Verified Vendor
                  </span>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>

      {/* Bottom border */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-forest-100" />
    </section>
  )
}