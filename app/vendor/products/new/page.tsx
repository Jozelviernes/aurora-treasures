'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'
import { ArrowLeft, Loader2 } from 'lucide-react'
import type { Category } from '@/types'
import ImageUpload from '@/components/ui/ImageUpload'

export default function NewProductPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [categories, setCategories] = useState<Category[]>([])
  const [vendorId, setVendorId] = useState<string | null>(null)
const [imageUrl, setImageUrl] = useState<string | null>(null)

  // Form state
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [price, setPrice] = useState('')
  const [stock, setStock] = useState('')
  const [categoryId, setCategoryId] = useState('')
  const [badge, setBadge] = useState('')
  const [isActive, setIsActive] = useState(true)

  useEffect(() => {
    async function load() {
      const supabase = createClient()

      const { data: { user } } = await supabase.auth.getUser()
      if (!user) return router.push('/login')

      const { data: vendor } = await supabase
  .from('vendors')
  .select('id')
  .eq('profile_id', user.id)
  .order('created_at', { ascending: true })
  .limit(1)
  .maybeSingle()

      if (!vendor) return router.push('/vendor')
      setVendorId(vendor.id)

      const { data: cats } = await supabase
        .from('categories')
        .select('*')
        .order('name')

      if (cats) setCategories(cats)
    }

    load()
  }, [router])

  // Auto-generate slug from name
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
    if (!vendorId) return

    setLoading(true)
    setError(null)

    const supabase = createClient()

    const { error } = await supabase
      .from('products')
      .insert({
        vendor_id:   vendorId,
        category_id: categoryId || null,
        name,
        slug:        generateSlug(name),
        description,
        price:       parseFloat(price),
        stock:       parseInt(stock),
        badge:       badge || null,
        image_url: imageUrl,
        is_active:   isActive,

      })

    if (error) {
      setError(error.message)
      setLoading(false)
      return
    }

    router.push('/vendor/products')
    router.refresh()
  }

  return (
    <div className="p-8 max-w-2xl">

      {/* Header */}
      <div className="mb-8">
        <Link
          href="/vendor/products"
          className="inline-flex items-center gap-2 font-body text-[13px] text-[#5A7060] hover:text-forest-600 transition-colors mb-4"
        >
          <ArrowLeft size={14} />
          Back to products
        </Link>
        <h1 className="font-display font-bold text-[28px] text-bark">
          Add New Product
        </h1>
      </div>

      {/* Form */}
      <div className="bg-white rounded-[24px] border border-forest-100 p-8">

        {error && (
          <div className="mb-6 px-4 py-3 bg-[#FEF0E8] border border-[#F0B898] rounded-[10px]">
            <p className="font-body text-[13px] text-[#A03010]">{error}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">

          {/* Name */}
          <div className="flex flex-col gap-1.5">
            <label className="font-body text-[12px] font-medium text-[#5A7060]">
              Product name *
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Wild Honey – Raw & Unfiltered"
              required
              className="w-full bg-white border border-[#C8D0C4] rounded-[8px] px-4 py-2.5 font-body text-[14px] text-bark placeholder:text-[#A0B0A8] focus:outline-none focus:border-forest-600 transition-colors"
            />
          </div>

          {/* Description */}
          <div className="flex flex-col gap-1.5">
            <label className="font-body text-[12px] font-medium text-[#5A7060]">
              Description *
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe your product..."
              required
              rows={4}
              className="w-full bg-white border border-[#C8D0C4] rounded-[8px] px-4 py-2.5 font-body text-[14px] text-bark placeholder:text-[#A0B0A8] focus:outline-none focus:border-forest-600 transition-colors resize-none"
            />
          </div>

{/* Product Image */}
<div className="flex flex-col gap-1.5">
  <label className="font-body text-[12px] font-medium text-[#5A7060]">
    Product image
  </label>
  {vendorId && (
    <ImageUpload
      value={imageUrl}
      onChange={setImageUrl}
      vendorId={vendorId}
    />
  )}
</div>
          {/* Price + Stock */}
          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="font-body text-[12px] font-medium text-[#5A7060]">
                Price (₱) *
              </label>
              <input
                type="number"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="0.00"
                required
                min="0"
                step="0.01"
                className="w-full bg-white border border-[#C8D0C4] rounded-[8px] px-4 py-2.5 font-body text-[14px] text-bark placeholder:text-[#A0B0A8] focus:outline-none focus:border-forest-600 transition-colors"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="font-body text-[12px] font-medium text-[#5A7060]">
                Stock *
              </label>
              <input
                type="number"
                value={stock}
                onChange={(e) => setStock(e.target.value)}
                placeholder="0"
                required
                min="0"
                className="w-full bg-white border border-[#C8D0C4] rounded-[8px] px-4 py-2.5 font-body text-[14px] text-bark placeholder:text-[#A0B0A8] focus:outline-none focus:border-forest-600 transition-colors"
              />
            </div>
          </div>

          {/* Category */}
          <div className="flex flex-col gap-1.5">
            <label className="font-body text-[12px] font-medium text-[#5A7060]">
              Category
            </label>
            <select
              value={categoryId}
              onChange={(e) => setCategoryId(e.target.value)}
              className="w-full bg-white border border-[#C8D0C4] rounded-[8px] px-4 py-2.5 font-body text-[14px] text-bark focus:outline-none focus:border-forest-600 transition-colors"
            >
              <option value="">Select a category</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.icon} {cat.name}
                </option>
              ))}
            </select>
          </div>

          {/* Badge */}
          <div className="flex flex-col gap-1.5">
            <label className="font-body text-[12px] font-medium text-[#5A7060]">
              Badge (optional)
            </label>
            <select
              value={badge}
              onChange={(e) => setBadge(e.target.value)}
              className="w-full bg-white border border-[#C8D0C4] rounded-[8px] px-4 py-2.5 font-body text-[14px] text-bark focus:outline-none focus:border-forest-600 transition-colors"
            >
              <option value="">No badge</option>
              <option value="organic">Organic</option>
              <option value="local">Local</option>
              <option value="handmade">Handmade</option>
              <option value="new">New</option>
              <option value="sale">Sale</option>
              <option value="featured">Featured</option>
            </select>
          </div>

          {/* Active toggle */}
          <div className="flex items-center justify-between py-3 border-t border-forest-50">
            <div>
              <p className="font-body font-medium text-[14px] text-bark">
                Active
              </p>
              <p className="font-body text-[12px] text-[#5A7060]">
                Visible to customers on the store
              </p>
            </div>
            <button
              type="button"
              onClick={() => setIsActive(!isActive)}
              className={`
                relative w-11 h-6 rounded-full transition-colors
                ${isActive ? 'bg-forest-600' : 'bg-[#C8D0C4]'}
              `}
            >
              <span className={`
                absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full
                transition-transform
                ${isActive ? 'translate-x-5' : 'translate-x-0'}
              `} />
            </button>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-forest-600 text-cream font-body text-[14px] font-medium py-3 rounded-full hover:bg-forest-800 transition-colors disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {loading && <Loader2 size={16} className="animate-spin" />}
            {loading ? 'Saving...' : 'Save Product'}
          </button>

        </form>
      </div>
    </div>
  )
}