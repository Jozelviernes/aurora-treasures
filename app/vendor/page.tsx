import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { Package, Store, TrendingUp, Plus } from 'lucide-react'
import Link from 'next/link'

export default async function VendorDashboardPage() {
  const supabase = await createClient()

  // Get current user
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const { data: vendor } = await supabase
  .from('vendors')
  .select('*')
  .eq('profile_id', user.id)
  .order('created_at', { ascending: true })
  .limit(1)
  .maybeSingle()

  // If no vendor profile yet — show setup prompt
  if (!vendor) {
    return (
      <div className="p-8 flex items-center justify-center min-h-screen">
        <div className="bg-white rounded-[24px] border border-forest-100 p-10 max-w-md w-full text-center">
          <span className="text-5xl mb-4 block">🌿</span>
          <h2 className="font-display font-bold text-[24px] text-bark mb-2">
            Set up your vendor profile
          </h2>
          <p className="font-body text-[14px] text-[#5A7060] leading-relaxed mb-6">
            You don&apos;t have a vendor profile yet. Set one up to start selling on Aurora Treasures.
          </p>
          <Link
            href="/vendor/settings"
            className="inline-flex items-center justify-center w-full bg-forest-600 text-cream font-body text-[14px] font-medium py-3 rounded-full hover:bg-forest-800 transition-colors"
          >
            Set Up Vendor Profile
          </Link>
        </div>
      </div>
    )
  }

  // Get vendor products
  const { data: products } = await supabase
    .from('products')
    .select('*')
    .eq('vendor_id', vendor.id)

  const totalProducts = products?.length ?? 0
  const activeProducts = products?.filter((p) => p.is_active).length ?? 0
  const totalStock = products?.reduce((sum, p) => sum + p.stock, 0) ?? 0

  const stats = [
    { label: 'Total Products', value: totalProducts, icon: Package,    color: 'bg-forest-50 text-forest-600' },
    { label: 'Active Products', value: activeProducts, icon: TrendingUp, color: 'bg-amber-50 text-amber-600' },
    { label: 'Total Stock',    value: totalStock,    icon: Store,      color: 'bg-river-light text-river-dark' },
  ]

  return (
    <div className="p-8">

      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-display font-bold text-[28px] text-bark">
            Welcome back 🌿
          </h1>
          <p className="font-body text-[14px] text-[#5A7060] mt-1">
            {vendor.name} · {vendor.town}, Aurora
          </p>
        </div>
        <Link
          href="/vendor/products/new"
          className="inline-flex items-center gap-2 bg-forest-600 text-cream font-body text-[13px] font-medium px-4 py-2.5 rounded-full hover:bg-forest-800 transition-colors"
        >
          <Plus size={15} />
          Add Product
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <div
              key={stat.label}
              className="bg-white rounded-[16px] border border-forest-100 p-6 flex items-center gap-4"
            >
              <div className={`w-12 h-12 rounded-full flex items-center justify-center ${stat.color}`}>
                <Icon size={20} />
              </div>
              <div>
                <p className="font-body text-[12px] text-[#5A7060]">{stat.label}</p>
                <p className="font-display font-bold text-[24px] text-bark">{stat.value}</p>
              </div>
            </div>
          )
        })}
      </div>

      {/* Recent Products */}
      <div className="bg-white rounded-[16px] border border-forest-100 p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display font-semibold text-[18px] text-bark">
            Your Products
          </h2>
          <Link
            href="/vendor/products"
            className="font-body text-[13px] text-forest-600 hover:text-forest-800 underline underline-offset-4 transition-colors"
          >
            View all
          </Link>
        </div>

        {totalProducts === 0 ? (
          <div className="text-center py-10">
            <span className="text-4xl mb-3 block">📦</span>
            <p className="font-body text-[14px] text-[#5A7060]">
              No products yet.{' '}
              <Link href="/vendor/products/new" className="text-forest-600 underline underline-offset-4">
                Add your first product
              </Link>
            </p>
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            {products?.slice(0, 5).map((product) => (
              <div
                key={product.id}
                className="flex items-center justify-between py-3 border-b border-forest-50 last:border-0"
              >
                <div className="flex flex-col gap-0.5">
                  <span className="font-body font-medium text-[14px] text-bark">
                    {product.name}
                  </span>
                  <span className="font-body text-[12px] text-[#5A7060]">
                    ₱{Number(product.price).toLocaleString()} · {product.stock} in stock
                  </span>
                </div>
                <span className={`
                  inline-flex items-center px-2.5 py-1 rounded-full font-body text-[11px] font-medium
                  ${product.is_active
                    ? 'bg-forest-50 text-forest-600'
                    : 'bg-[#F5F5F0] text-[#5A6060]'
                  }
                `}>
                  {product.is_active ? 'Active' : 'Inactive'}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}