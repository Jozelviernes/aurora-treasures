import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { PackageCheck, PhilippinePeso, ShoppingBag } from 'lucide-react'

type VendorOrderItem = {
  id: string
  product_name: string
  quantity: number
  unit_amount: number
  line_total: number
  created_at: string
  order: {
    id: string
    status: string
    customer_email: string | null
    created_at: string
    paid_at: string | null
  } | null
}

export default async function VendorOrdersPage() {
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

  const { data: orderItems } = await supabase
    .from('order_items')
    .select(`
      id,
      product_name,
      quantity,
      unit_amount,
      line_total,
      created_at,
      order:orders(id, status, customer_email, created_at, paid_at)
    `)
    .eq('vendor_id', vendor.id)
    .order('created_at', { ascending: false })

  const items = (orderItems ?? []) as unknown as VendorOrderItem[]
  const paidItems = items.filter((item) => item.order?.status === 'paid')
  const totalSales = paidItems.reduce((sum, item) => sum + Number(item.line_total), 0)
  const unitsSold = paidItems.reduce((sum, item) => sum + Number(item.quantity), 0)
  const paidOrderIds = new Set(paidItems.map((item) => item.order?.id).filter(Boolean))

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="font-display font-bold text-[28px] text-bark">
          Orders & Sales
        </h1>
        <p className="font-body text-[14px] text-[#5A7060] mt-1">
          Track paid orders that include your products.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="bg-white rounded-[16px] border border-forest-100 p-6">
          <PhilippinePeso size={20} className="text-forest-600 mb-3" />
          <p className="font-body text-[12px] text-[#5A7060]">Paid sales</p>
          <p className="font-display font-bold text-[26px] text-bark">
            PHP {totalSales.toLocaleString()}
          </p>
        </div>
        <div className="bg-white rounded-[16px] border border-forest-100 p-6">
          <ShoppingBag size={20} className="text-amber-600 mb-3" />
          <p className="font-body text-[12px] text-[#5A7060]">Paid orders</p>
          <p className="font-display font-bold text-[26px] text-bark">
            {paidOrderIds.size}
          </p>
        </div>
        <div className="bg-white rounded-[16px] border border-forest-100 p-6">
          <PackageCheck size={20} className="text-river-dark mb-3" />
          <p className="font-body text-[12px] text-[#5A7060]">Units sold</p>
          <p className="font-display font-bold text-[26px] text-bark">
            {unitsSold}
          </p>
        </div>
      </div>

      <div className="bg-white rounded-[16px] border border-forest-100 overflow-hidden">
        {items.length === 0 ? (
          <div className="text-center py-16">
            <h2 className="font-display font-semibold text-[20px] text-bark mb-2">
              No orders yet
            </h2>
            <p className="font-body text-[14px] text-[#5A7060]">
              New paid orders will appear here after checkout is completed.
            </p>
          </div>
        ) : (
          <table className="w-full">
            <thead>
              <tr className="border-b border-forest-100">
                <th className="text-left px-6 py-4 font-body text-[11px] font-medium uppercase tracking-widest text-[#5A7060]">
                  Product
                </th>
                <th className="text-left px-6 py-4 font-body text-[11px] font-medium uppercase tracking-widest text-[#5A7060]">
                  Customer
                </th>
                <th className="text-left px-6 py-4 font-body text-[11px] font-medium uppercase tracking-widest text-[#5A7060]">
                  Qty
                </th>
                <th className="text-left px-6 py-4 font-body text-[11px] font-medium uppercase tracking-widest text-[#5A7060]">
                  Total
                </th>
                <th className="text-left px-6 py-4 font-body text-[11px] font-medium uppercase tracking-widest text-[#5A7060]">
                  Status
                </th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item.id} className="border-b border-forest-50 last:border-0">
                  <td className="px-6 py-4">
                    <p className="font-body font-medium text-[14px] text-bark">
                      {item.product_name}
                    </p>
                    <p className="font-body text-[12px] text-[#5A7060]">
                      {item.order ? new Date(item.order.created_at).toLocaleString() : 'No order date'}
                    </p>
                  </td>
                  <td className="px-6 py-4 font-body text-[13px] text-[#5A7060]">
                    {item.order?.customer_email ?? 'Customer'}
                  </td>
                  <td className="px-6 py-4 font-body text-[13px] text-[#5A7060]">
                    {item.quantity}
                  </td>
                  <td className="px-6 py-4 font-body font-medium text-[14px] text-forest-600">
                    PHP {Number(item.line_total).toLocaleString()}
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2.5 py-1 rounded-full font-body text-[11px] font-medium capitalize ${
                      item.order?.status === 'paid'
                        ? 'bg-forest-50 text-forest-600'
                        : 'bg-amber-50 text-amber-800'
                    }`}>
                      {item.order?.status ?? 'pending'}
                    </span>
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
