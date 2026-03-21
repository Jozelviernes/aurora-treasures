'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { Eye, EyeOff, Loader2 } from 'lucide-react'

export default function VendorRegisterPage() {
  const router = useRouter()

  // ── AUTH FIELDS ──
  const [fullName, setFullName]   = useState('')
  const [email, setEmail]         = useState('')
  const [password, setPassword]   = useState('')
  const [showPassword, setShowPassword] = useState(false)

  // ── VENDOR FIELDS ──
  const [storeName, setStoreName]       = useState('')
  const [town, setTown]                 = useState('')
  const [description, setDescription]   = useState('')

  // ── UI STATES ──
  const [loading, setLoading]   = useState(false)
  const [error, setError]       = useState<string | null>(null)
  const [success, setSuccess]   = useState(false)
  const [step, setStep]         = useState<1 | 2>(1)
  // step 1 = account details, step 2 = store details

  // ── AUTO-GENERATE SLUG ──
  function generateSlug(name: string) {
    return name
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .trim()
  }

  // ── STEP 1 → STEP 2 ──
  function handleNextStep(e: React.FormEvent) {
    e.preventDefault()
    setStep(2)
  }

  // ── FINAL SUBMIT ──
  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError(null)

    const supabase = createClient()

    // Step 1 — create auth account
    const { data: authData, error: signUpError } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { full_name: fullName },
      },
    })

    if (signUpError) {
      setError(signUpError.message)
      setLoading(false)
      return
    }

    if (!authData.user) {
      setError('Failed to create account. Please try again.')
      setLoading(false)
      return
    }

    // Step 2 — create vendor record
    // is_approved: false — admin must approve before vendor goes live
    const { error: vendorError } = await supabase
      .from('vendors')
      .insert({
        profile_id:  authData.user.id,
        name:        storeName,
        slug:        generateSlug(storeName),
        town,
        description,
        is_approved: false,
      })

    if (vendorError) {
      setError(vendorError.message)
      setLoading(false)
      return
    }

    setSuccess(true)
    setLoading(false)
  }

  // ── SUCCESS STATE ──
  if (success) {
    return (
      <div className="min-h-screen bg-cream flex items-center justify-center px-4">
        <div className="w-full max-w-md text-center">
          <div className="bg-white rounded-[24px] border border-forest-100 p-10">
            <span className="text-5xl mb-4 block">🌿</span>
            <h2 className="font-display font-bold text-[24px] text-bark mb-2">
              Application submitted!
            </h2>
            <p className="font-body text-[14px] text-[#5A7060] leading-relaxed mb-2">
              We sent a confirmation link to{' '}
              <span className="text-bark font-medium">{email}</span>.
            </p>
            <p className="font-body text-[14px] text-[#5A7060] leading-relaxed mb-6">
              Once you confirm your email, our team will review your vendor
              application. You&apos;ll be notified when approved.
            </p>
            <Link
              href="/login"
              className="inline-flex items-center justify-center w-full bg-forest-600 text-cream font-body text-[14px] font-medium py-3 rounded-full hover:bg-forest-800 transition-colors"
            >
              Back to Sign In
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-cream flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-md">

        {/* Brand */}
        <div className="text-center mb-8">
          <Link href="/">
            <span className="font-display font-bold text-2xl text-forest-600">
              Aurora <span className="text-amber-600 italic">Treasures</span>
            </span>
          </Link>
          <p className="font-body text-[14px] text-[#5A7060] mt-2">
            Apply to become a vendor
          </p>
        </div>

        {/* Step indicator */}
        <div className="flex items-center gap-3 mb-6">
          <div className="flex items-center gap-2 flex-1">
            <div className={`
              w-7 h-7 rounded-full flex items-center justify-center font-body text-[12px] font-medium
              ${step >= 1 ? 'bg-forest-600 text-cream' : 'bg-forest-100 text-[#5A7060]'}
            `}>
              1
            </div>
            <span className="font-body text-[12px] text-[#5A7060]">
              Account
            </span>
          </div>
          <div className="flex-1 h-px bg-forest-100" />
          <div className="flex items-center gap-2 flex-1">
            <div className={`
              w-7 h-7 rounded-full flex items-center justify-center font-body text-[12px] font-medium
              ${step >= 2 ? 'bg-forest-600 text-cream' : 'bg-forest-100 text-[#5A7060]'}
            `}>
              2
            </div>
            <span className="font-body text-[12px] text-[#5A7060]">
              Store details
            </span>
          </div>
        </div>

        {/* Card */}
        <div className="bg-white rounded-[24px] border border-forest-100 p-8">

          {error && (
            <div className="mb-6 px-4 py-3 bg-[#FEF0E8] border border-[#F0B898] rounded-[10px]">
              <p className="font-body text-[13px] text-[#A03010]">{error}</p>
            </div>
          )}

          {/* ── STEP 1 — Account Details ── */}
          {step === 1 && (
            <form onSubmit={handleNextStep} className="flex flex-col gap-5">
              <div className="flex flex-col gap-1.5">
                <label className="font-body text-[12px] font-medium text-[#5A7060]">
                  Full name *
                </label>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Juan dela Cruz"
                  required
                  className="w-full bg-white border border-[#C8D0C4] rounded-[8px] px-4 py-2.5 font-body text-[14px] text-bark placeholder:text-[#A0B0A8] focus:outline-none focus:border-forest-600 transition-colors"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="font-body text-[12px] font-medium text-[#5A7060]">
                  Email address *
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  required
                  className="w-full bg-white border border-[#C8D0C4] rounded-[8px] px-4 py-2.5 font-body text-[14px] text-bark placeholder:text-[#A0B0A8] focus:outline-none focus:border-forest-600 transition-colors"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="font-body text-[12px] font-medium text-[#5A7060]">
                  Password *
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    required
                    minLength={6}
                    className="w-full bg-white border border-[#C8D0C4] rounded-[8px] px-4 py-2.5 pr-10 font-body text-[14px] text-bark placeholder:text-[#A0B0A8] focus:outline-none focus:border-forest-600 transition-colors"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#A0B0A8] hover:text-bark transition-colors"
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
                <p className="font-body text-[11px] text-[#A0B0A8]">
                  Minimum 6 characters
                </p>
              </div>

              <button
                type="submit"
                className="w-full bg-forest-600 text-cream font-body text-[14px] font-medium py-3 rounded-full hover:bg-forest-800 transition-colors"
              >
                Continue
              </button>
            </form>
          )}

          {/* ── STEP 2 — Store Details ── */}
          {step === 2 && (
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">

              <div className="flex flex-col gap-1.5">
                <label className="font-body text-[12px] font-medium text-[#5A7060]">
                  Store name *
                </label>
                <input
                  type="text"
                  value={storeName}
                  onChange={(e) => setStoreName(e.target.value)}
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
                  Store description *
                </label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Tell customers about your store and products..."
                  required
                  rows={4}
                  className="w-full bg-white border border-[#C8D0C4] rounded-[8px] px-4 py-2.5 font-body text-[14px] text-bark placeholder:text-[#A0B0A8] focus:outline-none focus:border-forest-600 transition-colors resize-none"
                />
              </div>

              <div className="px-4 py-3 bg-amber-50 border border-amber-100 rounded-[10px]">
                <p className="font-body text-[13px] text-amber-800">
                  Your store will be reviewed by our team before going live.
                  This usually takes 1-2 business days.
                </p>
              </div>

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="flex-1 border border-forest-600 text-forest-600 font-body text-[14px] font-medium py-3 rounded-full hover:bg-forest-50 transition-colors"
                >
                  Back
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 bg-forest-600 text-cream font-body text-[14px] font-medium py-3 rounded-full hover:bg-forest-800 transition-colors disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {loading && <Loader2 size={16} className="animate-spin" />}
                  {loading ? 'Submitting...' : 'Submit Application'}
                </button>
              </div>

            </form>
          )}

          {/* Sign in link */}
          <p className="text-center font-body text-[13px] text-[#5A7060] mt-6">
            Already have an account?{' '}
            <Link
              href="/login"
              className="text-forest-600 font-medium hover:text-forest-800 transition-colors"
            >
              Sign in
            </Link>
          </p>

        </div>
      </div>
    </div>
  )
}