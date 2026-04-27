'use client'

import { useState } from 'react'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'
import { ArrowLeft, Loader2, MailCheck } from 'lucide-react'

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [sent, setSent] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError(null)

    const supabase = createClient()
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/login`,
    })

    if (error) {
      setError(error.message)
      setLoading(false)
      return
    }

    setSent(true)
    setLoading(false)
  }

  if (sent) {
    return (
      <div className="min-h-screen bg-cream flex items-center justify-center px-4">
        <div className="w-full max-w-md text-center">
          <div className="bg-white rounded-[24px] border border-forest-100 p-10">
            <div className="w-16 h-16 rounded-full bg-forest-50 flex items-center justify-center mx-auto mb-4">
              <MailCheck size={30} className="text-forest-600" />
            </div>
            <h1 className="font-display font-bold text-[26px] text-bark mb-2">
              Check your email
            </h1>
            <p className="font-body text-[14px] text-[#5A7060] leading-relaxed mb-6">
              If an account exists for {email}, Supabase will send a password reset link.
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
    <div className="min-h-screen bg-cream flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <Link
          href="/login"
          className="inline-flex items-center gap-2 font-body text-[13px] text-[#5A7060] hover:text-forest-600 transition-colors mb-5"
        >
          <ArrowLeft size={14} />
          Back to sign in
        </Link>

        <div className="bg-white rounded-[24px] border border-forest-100 p-8">
          <h1 className="font-display font-bold text-[26px] text-bark mb-2">
            Reset your password
          </h1>
          <p className="font-body text-[14px] text-[#5A7060] leading-relaxed mb-6">
            Enter your email and we will send a reset link if the account exists.
          </p>

          {error && (
            <div className="mb-6 px-4 py-3 bg-[#FEF0E8] border border-[#F0B898] rounded-[10px]">
              <p className="font-body text-[13px] text-[#A03010]">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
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

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-forest-600 text-cream font-body text-[14px] font-medium py-3 rounded-full hover:bg-forest-800 transition-colors disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {loading && <Loader2 size={16} className="animate-spin" />}
              {loading ? 'Sending...' : 'Send Reset Link'}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
