'use client'

import { useState, useRef } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Upload, X, Loader2, ImageIcon } from 'lucide-react'
import Image from 'next/image'

type Props = {
  value: string | null        // current image URL
  onChange: (url: string | null) => void  // called when image changes
  vendorId: string            // used to organize files in storage
}

export default function ImageUpload({ value, onChange, vendorId }: Props) {
  const [uploading, setUploading] = useState(false)
  const [error, setError]         = useState<string | null>(null)
  const fileInputRef              = useRef<HTMLInputElement>(null)
  // useRef — lets us programmatically click the hidden file input

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    // ?.[0] — safely get first file, returns undefined if no files selected

    if (!file) return

    // ── VALIDATE FILE ──
    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp']
    if (!allowedTypes.includes(file.type)) {
      setError('Only JPG, PNG, and WebP images are allowed')
      return
    }

    if (file.size > 5 * 1024 * 1024) {
      setError('Image must be smaller than 5MB')
      return
    }

    setUploading(true)
    setError(null)

    const supabase = createClient()

    // ── GENERATE UNIQUE FILENAME ──
    // Format: vendorId/timestamp-filename.ext
    // This organizes files by vendor and prevents name conflicts
    const fileExt  = file.name.split('.').pop()
    const fileName = `${vendorId}/${Date.now()}-${Math.random().toString(36).slice(2)}.${fileExt}`

    // ── DELETE OLD IMAGE IF EXISTS ──
    if (value) {
      // Extract file path from the full URL
      const oldPath = value.split('/product-images/')[1]
      if (oldPath) {
        await supabase.storage
          .from('product-images')
          .remove([oldPath])
      }
    }

    // ── UPLOAD NEW IMAGE ──
    const { data, error: uploadError } = await supabase.storage
      .from('product-images')  // bucket name
      .upload(fileName, file, {
        cacheControl: '3600',  // cache for 1 hour
        upsert: false,         // don't overwrite existing files
      })

    if (uploadError) {
      setError(uploadError.message)
      setUploading(false)
      return
    }

    // ── GET PUBLIC URL ──
    const { data: { publicUrl } } = supabase.storage
      .from('product-images')
      .getPublicUrl(data.path)

    onChange(publicUrl)  // pass URL back to parent form
    setUploading(false)
  }

  async function handleRemove() {
    if (!value) return

    const supabase = createClient()

    // Extract file path from full URL and delete from storage
    const oldPath = value.split('/product-images/')[1]
    if (oldPath) {
      await supabase.storage
        .from('product-images')
        .remove([oldPath])
    }

    onChange(null)  // clear the image URL in parent form
  }

  return (
    <div className="flex flex-col gap-2">

      {value ? (
        // ── IMAGE PREVIEW ──
        <div className="relative w-full h-48 rounded-[12px] overflow-hidden border border-forest-100">
          <Image
            src={value}
            alt="Product image"
            fill                    // fills the container
            className="object-cover" // crops to fit without stretching
          />
          {/* Remove button */}
          <button
            type="button"
            onClick={handleRemove}
            className="absolute top-2 right-2 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-sm hover:bg-[#FEF0E8] transition-colors"
          >
            <X size={14} className="text-[#A03010]" />
          </button>
        </div>
      ) : (
        // ── UPLOAD AREA ──
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          // ?. — optional chaining, safe even if ref is null
          disabled={uploading}
          className="w-full h-48 rounded-[12px] border-2 border-dashed border-forest-100 bg-forest-50 flex flex-col items-center justify-center gap-3 hover:border-forest-200 hover:bg-forest-100 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {uploading ? (
            <>
              <Loader2 size={24} className="animate-spin text-forest-600" />
              <span className="font-body text-[13px] text-forest-600">
                Uploading...
              </span>
            </>
          ) : (
            <>
              <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center">
                <ImageIcon size={20} className="text-forest-600" />
              </div>
              <div className="text-center">
                <span className="font-body text-[13px] font-medium text-forest-600">
                  Click to upload image
                </span>
                <p className="font-body text-[11px] text-[#5A7060] mt-0.5">
                  JPG, PNG, WebP — max 5MB
                </p>
              </div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-forest-600 text-cream rounded-full font-body text-[12px]">
                <Upload size={13} />
                Choose File
              </div>
            </>
          )}
        </button>
      )}

      {/* Hidden file input — triggered by the button above */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        onChange={handleFileChange}
        className="hidden"  // invisible — we use our custom button instead
      />

      {/* Error message */}
      {error && (
        <p className="font-body text-[12px] text-[#A03010]">{error}</p>
      )}
    </div>
  )
}