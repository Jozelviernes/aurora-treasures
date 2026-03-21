'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { Loader2 } from 'lucide-react'

export default function VendorSettingsPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)
  const [vendorId, setVendorId] = useState<string | null>(null)

  const [name, setName] = useState('')
  const [town, setTown] = useState('')
  const [description, setDescription] = useState('')

  useEffect(() => {
    async function load() {
      setLoading(true)
      const supabase = createClient()

      const { data: { user } } = await supabase.auth.getUser()
      if (!user) return router.push('/login')

      const { data: vendor } = await supabase
        .from('vendors')
        .select('*')
        .eq('profile_id', user.id)
.order('created_at', { ascending: true })
.limit(1)
.maybeSingle()

      if (vendor) {
        setVendorId(vendor.id)
        setName(vendor.name)
        setTown(vendor.town)
        setDescription(vendor.description)
      }

      setLoading(false)
    }

    load()
  }, [router])

  function generateSlug(name: string) {
    return name
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .trim()
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSaving(true)
    setError(null)
    setSuccess(false)

    const supabase = createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return

    if (vendorId) {
      // Update existing vendor
      const { error } = await supabase
        .from('vendors')
        .update({ name, town, description })
        .eq('id', vendorId)

      if (error) {
        setError(error.message)
        setSaving(false)
        return
      }
    } else {
      // Create new vendor
      const { error } = await supabase
        .from('vendors')
        .insert({
          profile_id:  user.id,
          name,
          slug:        generateSlug(name),
          town,
          description,
          is_approved: false,
        })

      if (error) {
        setError(error.message)
        setSaving(false)
        return
      }
    }

    setSuccess(true)
    setSaving(false)
    router.refresh()
  }

  if (loading) {
    return (
      <div className="p-8 flex items-center justify-center">
        <Loader2 size={24} className="animate-spin text-forest-600" />
      </div>
    )
  }

  return (
    <div className="p-8 max-w-2xl">

      <div className="mb-8">
        <h1 className="font-display font-bold text-[28px] text-bark">
          Vendor Settings
        </h1>
        <p className="font-body text-[14px] text-[#5A7060] mt-1">
          {vendorId ? 'Update your vendor profile' : 'Set up your vendor profile'}
        </p>
      </div>

      <div className="bg-white rounded-[24px] border border-forest-100 p-8">

        {error && (
          <div className="mb-6 px-4 py-3 bg-[#FEF0E8] border border-[#F0B898] rounded-[10px]">
            <p className="font-body text-[13px] text-[#A03010]">{error}</p>
          </div>
        )}

        {success && (
          <div className="mb-6 px-4 py-3 bg-forest-50 border border-forest-100 rounded-[10px]">
            <p className="font-body text-[13px] text-forest-600">
              Profile saved successfully ✓
            </p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">

          <div className="flex flex-col gap-1.5">
            <label className="font-body text-[12px] font-medium text-[#5A7060]">
              Store name *
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Baler Highlands Farm"
              required
              className="w-full bg-white border border-[#C8D0C4] rounded-[8px] px-4 py-2.5 font-body text-[14px] text-bark placeholder:text-[#A0B0A8] focus:outline-none focus:border-forest-600 transition-colors"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="font-body text-[12px] font-medium text-[#5A7060]">
              Town *
            </label>
            <input
              type="text"
              value={town}
              onChange={(e) => setTown(e.target.value)}
              placeholder="e.g. Baler"
              required
              className="w-full bg-white border border-[#C8D0C4] rounded-[8px] px-4 py-2.5 font-body text-[14px] text-bark placeholder:text-[#A0B0A8] focus:outline-none focus:border-forest-600 transition-colors"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="font-body text-[12px] font-medium text-[#5A7060]">
              Description *
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Tell customers about your store..."
              required
              rows={4}
              className="w-full bg-white border border-[#C8D0C4] rounded-[8px] px-4 py-2.5 font-body text-[14px] text-bark placeholder:text-[#A0B0A8] focus:outline-none focus:border-forest-600 transition-colors resize-none"
            />
          </div>

          {!vendorId && (
            <div className="px-4 py-3 bg-amber-50 border border-amber-100 rounded-[10px]">
              <p className="font-body text-[13px] text-amber-800">
                Your vendor profile will be reviewed by an admin before your
                products are visible to customers.
              </p>
            </div>
          )}

          <button
            type="submit"
            disabled={saving}
            className="w-full bg-forest-600 text-cream font-body text-[14px] font-medium py-3 rounded-full hover:bg-forest-800 transition-colors disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {saving && <Loader2 size={16} className="animate-spin" />}
            {saving ? 'Saving...' : vendorId ? 'Update Profile' : 'Create Vendor Profile'}
          </button>

        </form>
      </div>
    </div>
  )
}