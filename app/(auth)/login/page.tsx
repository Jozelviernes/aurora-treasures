'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { Eye, EyeOff, Loader2 } from 'lucide-react'

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError(null)

    const supabase = createClient()

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })

    if (error) {
      setError(error.message)
      setLoading(false)
      return
    }

    router.push('/')
    router.refresh()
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
            Sign in to your account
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

          <form onSubmit={handleLogin} className="flex flex-col gap-5">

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
              <div className="flex items-center justify-between">
                <label className="font-body text-[12px] font-medium text-[#5A7060]">
                  Password
                </label>
                <Link
                  href="/forgot-password"
                  className="font-body text-[12px] text-forest-600 hover:text-forest-800 transition-colors"
                >
                  Forgot password?
                </Link>
              </div>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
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
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-forest-600 text-cream font-body text-[14px] font-medium py-3 rounded-full hover:bg-forest-800 transition-colors disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {loading && <Loader2 size={16} className="animate-spin" />}
              {loading ? 'Signing in...' : 'Sign In'}
            </button>

          </form>

          {/* Divider */}
          <div className="flex items-center gap-3 my-6">
            <div className="flex-1 h-px bg-forest-100" />
            <span className="font-body text-[12px] text-[#A0B0A8]">or</span>
            <div className="flex-1 h-px bg-forest-100" />
          </div>

          {/* Sign up link */}
          <p className="text-center font-body text-[13px] text-[#5A7060]">
            Don&apos;t have an account?{' '}
            <Link
              href="/signup"
              className="text-forest-600 font-medium hover:text-forest-800 transition-colors"
            >
              Sign up for free
            </Link>
          </p>

        </div>
      </div>
    </div>
  )
}