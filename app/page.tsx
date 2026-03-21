import Hero from '@/components/shop/Hero'
import CategoriesSection from '@/components/shop/CategoriesSection'
import FeaturedProducts from '@/components/shop/FeaturedProducts'
import FeaturedVendors from '@/components/shop/FeaturedVendors'
import CTABanner from '@/components/shop/CTABanner'
import { getProducts, getVendors, getCategories } from '@/lib/supabase/queries'

export default async function HomePage() {
  const [products, vendors, categories] = await Promise.all([
    getProducts(),
    getVendors(),
    getCategories(),
  ])

  return (
    <>
      <Hero products={products} vendors={vendors} categories={categories} />
      <CategoriesSection categories={categories} products={products} />
      <FeaturedProducts products={products} />
      <FeaturedVendors vendors={vendors} products={products} />
      <CTABanner />
    </>
  )
}