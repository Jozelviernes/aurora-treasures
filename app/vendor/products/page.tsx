import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { Plus, Pencil } from 'lucide-react'

export default async function VendorProductsPage() {
  const supabase = await createClient()

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

const { data: vendor } = await supabase
  .from('vendors')
  .select('*')
  .eq('profile_id', user.id)
  .order('created_at', { ascending: true })
  .limit(1)
  .maybeSingle()

  if (!vendor) redirect('/vendor')

  const { data: products } = await supabase
    .from('products')
    .select('*, category:categories(*)')
    .eq('vendor_id', vendor.id)
    .order('created_at', { ascending: false })

  return (
    <div className="p-8">

      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-display font-bold text-[28px] text-bark">
            Products
          </h1>
          <p className="font-body text-[14px] text-[#5A7060] mt-1">
            {products?.length ?? 0} products in your store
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

      {/* Products Table */}
      <div className="bg-white rounded-[16px] border border-forest-100 overflow-hidden">
        {!products || products.length === 0 ? (
          <div className="text-center py-16">
            <span className="text-5xl mb-4 block">📦</span>
            <h2 className="font-display font-semibold text-[20px] text-bark mb-2">
              No products yet
            </h2>
            <p className="font-body text-[14px] text-[#5A7060] mb-6">
              Add your first product to start selling.
            </p>
            <Link
              href="/vendor/products/new"
              className="inline-flex items-center gap-2 bg-forest-600 text-cream font-body text-[13px] font-medium px-5 py-3 rounded-full hover:bg-forest-800 transition-colors"
            >
              <Plus size={15} />
              Add Product
            </Link>
          </div>
        ) : (
          <table className="w-full">
            <thead>
              <tr className="border-b border-forest-100">
                <th className="text-left px-6 py-4 font-body text-[11px] font-medium uppercase tracking-widest text-[#5A7060]">
                  Product
                </th>
                <th className="text-left px-6 py-4 font-body text-[11px] font-medium uppercase tracking-widest text-[#5A7060]">
                  Category
                </th>
                <th className="text-left px-6 py-4 font-body text-[11px] font-medium uppercase tracking-widest text-[#5A7060]">
                  Price
                </th>
                <th className="text-left px-6 py-4 font-body text-[11px] font-medium uppercase tracking-widest text-[#5A7060]">
                  Stock
                </th>
                <th className="text-left px-6 py-4 font-body text-[11px] font-medium uppercase tracking-widest text-[#5A7060]">
                  Status
                </th>
                <th className="text-left px-6 py-4 font-body text-[11px] font-medium uppercase tracking-widest text-[#5A7060]">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr
                  key={product.id}
                  className="border-b border-forest-50 last:border-0 hover:bg-cream transition-colors"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-[8px] bg-forest-50 flex items-center justify-center text-xl flex-shrink-0">
                        {product.category?.icon ?? '📦'}
                      </div>
                      <span className="font-body font-medium text-[14px] text-bark">
                        {product.name}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="font-body text-[13px] text-[#5A7060]">
                      {product.category?.name ?? '—'}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="font-body font-medium text-[14px] text-forest-600">
                      ₱{Number(product.price).toLocaleString()}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="font-body text-[13px] text-[#5A7060]">
                      {product.stock}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`
                      inline-flex items-center px-2.5 py-1 rounded-full font-body text-[11px] font-medium
                      ${product.is_active
                        ? 'bg-forest-50 text-forest-600'
                        : 'bg-[#F5F5F0] text-[#5A6060]'
                      }
                    `}>
                      {product.is_active ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <Link
                      href={`/vendor/products/${product.id}/edit`}
                      className="inline-flex items-center gap-1.5 font-body text-[12px] text-forest-600 hover:text-forest-800 transition-colors"
                    >
                      <Pencil size={13} />
                      Edit
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}