'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { Eye, EyeOff, Loader2 } from 'lucide-react'

export default function SignupPage() {
  const router = useRouter()
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)

  async function handleSignup(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError(null)

    const supabase = createClient()

    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: fullName,
        },
      },
    })

    if (error) {
      setError(error.message)
      setLoading(false)
      return
    }

    setSuccess(true)
    setLoading(false)
  }

  // Success state — email confirmation sent
  if (success) {
    return (
      <div className="min-h-screen bg-cream flex items-center justify-center px-4">
        <div className="w-full max-w-md text-center">
          <div className="bg-white rounded-[24px] border border-forest-100 p-10">
            <span className="text-5xl mb-4 block">📬</span>
            <h2 className="font-display font-bold text-[24px] text-bark mb-2">
              Check your email
            </h2>
            <p className="font-body text-[14px] text-[#5A7060] leading-relaxed">
              We sent a confirmation link to{' '}
              <span className="text-bark font-medium">{email}</span>.
              Click the link to activate your account.
            </p>
            <Link
              href="/login"
              className="inline-flex items-center justify-center mt-6 w-full bg-forest-600 text-cream font-body text-[14px] font-medium py-3 rounded-full hover:bg-forest-800 transition-colors"
            >
              Back to Sign In
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-cream flex items-center justify-center px-4">
      <div className="w-full max-w-md">

        {/* Brand */}
        <div className="text-center mb-8">
          <Link href="/">
            <span className="font-display font-bold text-2xl text-forest-600">
              Aurora <span className="text-amber-600 italic">Treasures</span>
            </span>
          </Link>
          <p className="font-body text-[14px] text-[#5A7060] mt-2">
            Create your free account
          </p>
        </div>

        {/* Card */}
        <div className="bg-white rounded-[24px] border border-forest-100 p-8">

          {/* Error */}
          {error && (
            <div className="mb-6 px-4 py-3 bg-[#FEF0E8] border border-[#F0B898] rounded-[10px]">
              <p className="font-body text-[13px] text-[#A03010]">{error}</p>
            </div>
          )}

          <form onSubmit={handleSignup} className="flex flex-col gap-5">

            {/* Full Name */}
            <div className="flex flex-col gap-1.5">
              <label className="font-body text-[12px] font-medium text-[#5A7060]">
                Full name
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

            {/* Email */}
            <div className="flex flex-col gap-1.5">
              <label className="font-body text-[12px] font-medium text-[#5A7060]">
                Email address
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

            {/* Password */}
            <div className="flex flex-col gap-1.5">
              <label className="font-body text-[12px] font-medium text-[#5A7060]">
                Password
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
                  {showPassword
                    ? <EyeOff size={16} />
                    : <Eye size={16} />
                  }
                </button>
              </div>
              <p className="font-body text-[11px] text-[#A0B0A8]">
                Minimum 6 characters
              </p>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-forest-600 text-cream font-body text-[14px] font-medium py-3 rounded-full hover:bg-forest-800 transition-colors disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {loading && <Loader2 size={16} className="animate-spin" />}
              {loading ? 'Creating account...' : 'Create Account'}
            </button>

          </form>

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
          {/* Vendor link */}
<div className="mt-4 pt-4 border-t border-forest-50 text-center">
  <p className="font-body text-[13px] text-[#5A7060]">
    Want to sell on Aurora Treasures?{' '}
    <Link
      href="/vendor-register"
      className="text-amber-600 font-medium hover:text-amber-800 transition-colors"
    >
      Apply as a vendor
    </Link>
  </p>
</div>

        </div>
      </div>
    </div>
  )
}