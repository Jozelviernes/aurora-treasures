import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { revalidatePath } from 'next/cache'
import { CheckCircle, Clock, Store, XCircle } from 'lucide-react'

type VendorRow = {
  id: string
  profile_id: string
  name: string
  town: string
  description: string
  is_approved: boolean
  created_at: string
}

async function approveVendor(formData: FormData) {
  'use server'

  const vendorId = String(formData.get('vendorId') ?? '')
  const profileId = String(formData.get('profileId') ?? '')
  const supabase = await createClient()

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const { data: profile } = await supabase
    .from('profiles')
    .select('role')
    .eq('id', user.id)
    .single()

  if (profile?.role !== 'admin') redirect('/')

  await supabase
    .from('vendors')
    .update({ is_approved: true })
    .eq('id', vendorId)

  await supabase
    .from('profiles')
    .update({ role: 'vendor' })
    .eq('id', profileId)

  revalidatePath('/admin')
  revalidatePath('/vendors')
}

async function suspendVendor(formData: FormData) {
  'use server'

  const vendorId = String(formData.get('vendorId') ?? '')
  const supabase = await createClient()

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const { data: profile } = await supabase
    .from('profiles')
    .select('role')
    .eq('id', user.id)
    .single()

  if (profile?.role !== 'admin') redirect('/')

  await supabase
    .from('vendors')
    .update({ is_approved: false })
    .eq('id', vendorId)

  revalidatePath('/admin')
  revalidatePath('/vendors')
}

export default async function AdminDashboardPage() {
  const supabase = await createClient()

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const { data: profile } = await supabase
    .from('profiles')
    .select('role')
    .eq('id', user.id)
    .single()

  if (profile?.role !== 'admin') redirect('/')

  const [{ data: vendors }, { data: orders }] = await Promise.all([
    supabase
      .from('vendors')
      .select('*')
      .order('created_at', { ascending: false }),
    supabase
      .from('orders')
      .select('id, status, total_amount, created_at')
      .order('created_at', { ascending: false })
      .limit(8),
  ])

  const vendorRows = (vendors ?? []) as VendorRow[]
  const pendingVendors = vendorRows.filter((vendor) => !vendor.is_approved)
  const approvedVendors = vendorRows.filter((vendor) => vendor.is_approved)
  const paidRevenue = (orders ?? [])
    .filter((order) => order.status === 'paid')
    .reduce((sum, order) => sum + Number(order.total_amount), 0)

  return (
    <div className="min-h-screen bg-cream">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-8 py-10">
        <div className="mb-8">
          <p className="font-body text-[12px] uppercase tracking-widest text-[#5A7060]">
            Admin
          </p>
          <h1 className="font-display font-bold text-[32px] text-bark">
            Marketplace Dashboard
          </h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="bg-white rounded-[16px] border border-forest-100 p-6">
            <Clock size={20} className="text-amber-600 mb-3" />
            <p className="font-body text-[12px] text-[#5A7060]">Pending vendors</p>
            <p className="font-display font-bold text-[28px] text-bark">{pendingVendors.length}</p>
          </div>
          <div className="bg-white rounded-[16px] border border-forest-100 p-6">
            <Store size={20} className="text-forest-600 mb-3" />
            <p className="font-body text-[12px] text-[#5A7060]">Approved vendors</p>
            <p className="font-display font-bold text-[28px] text-bark">{approvedVendors.length}</p>
          </div>
          <div className="bg-white rounded-[16px] border border-forest-100 p-6">
            <CheckCircle size={20} className="text-river-dark mb-3" />
            <p className="font-body text-[12px] text-[#5A7060]">Recent paid revenue</p>
            <p className="font-display font-bold text-[28px] text-bark">
              PHP {paidRevenue.toLocaleString()}
            </p>
          </div>
        </div>

        <section className="bg-white rounded-[16px] border border-forest-100 overflow-hidden mb-8">
          <div className="px-6 py-4 border-b border-forest-100">
            <h2 className="font-display font-semibold text-[20px] text-bark">
              Vendor Approval
            </h2>
          </div>

          {vendorRows.length === 0 ? (
            <div className="p-10 text-center font-body text-[14px] text-[#5A7060]">
              No vendor applications yet.
            </div>
          ) : (
            <div className="divide-y divide-forest-50">
              {vendorRows.map((vendor) => (
                <div key={vendor.id} className="p-6 flex flex-col lg:flex-row gap-4 lg:items-center">
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <h3 className="font-display font-semibold text-[18px] text-bark">
                        {vendor.name}
                      </h3>
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-full font-body text-[11px] font-medium ${
                        vendor.is_approved
                          ? 'bg-forest-50 text-forest-600'
                          : 'bg-amber-50 text-amber-800'
                      }`}>
                        {vendor.is_approved ? 'Approved' : 'Pending review'}
                      </span>
                    </div>
                    <p className="font-body text-[13px] text-[#5A7060] mb-2">
                      {vendor.town}, Aurora
                    </p>
                    <p className="font-body text-[13px] text-[#5A7060] leading-relaxed max-w-3xl">
                      {vendor.description}
                    </p>
                  </div>

                  <div className="flex gap-2">
                    {!vendor.is_approved && (
                      <form action={approveVendor}>
                        <input type="hidden" name="vendorId" value={vendor.id} />
                        <input type="hidden" name="profileId" value={vendor.profile_id} />
                        <button className="inline-flex items-center gap-2 bg-forest-600 text-cream font-body text-[13px] font-medium px-4 py-2.5 rounded-full hover:bg-forest-800 transition-colors">
                          <CheckCircle size={15} />
                          Approve
                        </button>
                      </form>
                    )}
                    {vendor.is_approved && (
                      <form action={suspendVendor}>
                        <input type="hidden" name="vendorId" value={vendor.id} />
                        <button className="inline-flex items-center gap-2 bg-[#FEF0E8] text-[#A03010] font-body text-[13px] font-medium px-4 py-2.5 rounded-full hover:bg-[#F0B898] transition-colors">
                          <XCircle size={15} />
                          Suspend
                        </button>
                      </form>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="bg-white rounded-[16px] border border-forest-100 overflow-hidden">
          <div className="px-6 py-4 border-b border-forest-100">
            <h2 className="font-display font-semibold text-[20px] text-bark">
              Recent Orders
            </h2>
          </div>
          <div className="divide-y divide-forest-50">
            {(orders ?? []).length === 0 ? (
              <div className="p-10 text-center font-body text-[14px] text-[#5A7060]">
                No orders yet.
              </div>
            ) : (
              orders?.map((order) => (
                <div key={order.id} className="px-6 py-4 flex items-center justify-between">
                  <div>
                    <p className="font-body font-medium text-[14px] text-bark">
                      Order {String(order.id).slice(0, 8)}
                    </p>
                    <p className="font-body text-[12px] text-[#5A7060]">
                      {new Date(order.created_at).toLocaleString()}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-body font-semibold text-[14px] text-forest-600">
                      PHP {Number(order.total_amount).toLocaleString()}
                    </p>
                    <p className="font-body text-[12px] text-[#5A7060] capitalize">
                      {order.status}
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>
      </div>
    </div>
  )
}
