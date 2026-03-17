import Hero from '@/components/shop/Hero'
import CategoriesSection from '@/components/shop/CategoriesSection'
import FeaturedProducts from '@/components/shop/FeaturedProducts'
import FeaturedVendors from '@/components/shop/FeaturedVendors'
import CTABanner from '@/components/shop/CTABanner'

export default function HomePage() {
  return (
    <>
      <Hero />
      <CategoriesSection />
      <FeaturedProducts />
      <FeaturedVendors />
      <CTABanner />
    </>
  )
}