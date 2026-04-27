'use client'

import Link from 'next/link'
import { ShoppingCart, Search, Menu, X, User, LogOut } from 'lucide-react'
import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'
import type { User as SupabaseUser } from '@supabase/supabase-js'
import { useCartStore } from '@/lib/store/cartStore'

export default function Navbar() {
  const router = useRouter()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [user, setUser] = useState<SupabaseUser | null>(null)
  const [loading, setLoading] = useState(true)
  const [mounted, setMounted] = useState(false)
  const totalItems = useCartStore((state) => state.totalItems())

  useEffect(() => {
    const frame = requestAnimationFrame(() => setMounted(true))
    const supabase = createClient()

    // Get current session
    supabase.auth.getUser().then(({ data: { user } }) => {
      setUser(user)
      setLoading(false)
    })

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setUser(session?.user ?? null)
      }
    )

    return () => {
      cancelAnimationFrame(frame)
      subscription.unsubscribe()
    }
  }, [])

  async function handleSignOut() {
    const supabase = createClient()
    await supabase.auth.signOut()
    router.push('/')
    router.refresh()
  }

  return (
    <nav className="sticky top-0 z-50 bg-[#FAFAF7] border-b border-forest-100">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Brand */}
          <Link href="/" className="flex items-center gap-2">
            <span className="font-display font-bold text-lg text-forest-600">
              Aurora{' '}
              <span className="text-amber-600 italic">Treasures</span>
            </span>
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-6">
            <Link
              href="/products"
              className="font-body text-[13px] text-[#5A6B60] hover:text-forest-600 transition-colors"
            >
              Products
            </Link>
            <Link
              href="/vendors"
              className="font-body text-[13px] text-[#5A6B60] hover:text-forest-600 transition-colors"
            >
              Vendors
            </Link>
            <Link
              href="/categories"
              className="font-body text-[13px] text-[#5A6B60] hover:text-forest-600 transition-colors"
            >
              Categories
            </Link>
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center gap-3">

            {/* Search */}
            <button className="hidden md:flex items-center justify-center w-8 h-8 rounded-full hover:bg-forest-50 transition-colors">
              <Search size={16} className="text-[#5A6B60]" />
            </button>

            {/* Cart */}
<Link
  href="/cart"
  className="relative flex items-center justify-center w-[34px] h-[34px] rounded-full bg-forest-50 hover:bg-forest-100 transition-colors"
>
  <ShoppingCart size={16} className="text-forest-600" />
  {mounted && totalItems > 0 && (
    <span className="absolute -top-1 -right-1 w-4 h-4 bg-amber-600 text-white text-[10px] font-body font-medium rounded-full flex items-center justify-center">
      {totalItems}
    </span>
  )}
</Link>

            {/* Auth buttons */}
            {!loading && (
              <>
                {user ? (
                  // Logged in
                  <div className="hidden md:flex items-center gap-2">
                    <Link
                      href="/vendor"
                      className="inline-flex items-center gap-1.5 font-body text-[13px] text-[#5A6B60] hover:text-forest-600 transition-colors"
                    >
                      <User size={14} />
                      Dashboard
                    </Link>
                    <button
                      onClick={handleSignOut}
                      className="inline-flex items-center gap-1.5 font-body text-[13px] font-medium bg-forest-50 text-forest-600 px-4 py-[7px] rounded-full hover:bg-forest-100 transition-colors"
                    >
                      <LogOut size={14} />
                      Sign Out
                    </button>
                  </div>
                ) : (
                  // Logged out
                  <Link
                    href="/login"
                    className="hidden md:inline-flex font-body text-[13px] font-medium bg-forest-600 text-cream px-4 py-[7px] rounded-full hover:bg-forest-800 transition-colors"
                  >
                    Sign In
                  </Link>
                )}
              </>
            )}

            {/* Mobile Menu Toggle */}
            <button
              className="md:hidden flex items-center justify-center w-8 h-8"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen
                ? <X size={20} className="text-bark" />
                : <Menu size={20} className="text-bark" />
              }
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-forest-100 py-4 flex flex-col gap-4">
            <Link
              href="/products"
              className="font-body text-[13px] text-[#5A6B60] hover:text-forest-600"
              onClick={() => setIsMenuOpen(false)}
            >
              Products
            </Link>
            <Link
              href="/vendors"
              className="font-body text-[13px] text-[#5A6B60] hover:text-forest-600"
              onClick={() => setIsMenuOpen(false)}
            >
              Vendors
            </Link>
            <Link
              href="/categories"
              className="font-body text-[13px] text-[#5A6B60] hover:text-forest-600"
              onClick={() => setIsMenuOpen(false)}
            >
              Categories
            </Link>

            {!loading && (
              <>
                {user ? (
                  <>
                    <Link
                      href="/vendor"
                      className="font-body text-[13px] text-[#5A6B60] hover:text-forest-600"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      Dashboard
                    </Link>
                    <button
                      onClick={handleSignOut}
                      className="inline-flex items-center gap-1.5 font-body text-[13px] font-medium bg-forest-600 text-cream px-4 py-[7px] rounded-full w-fit hover:bg-forest-800 transition-colors"
                    >
                      <LogOut size={14} />
                      Sign Out
                    </button>
                  </>
                ) : (
                  <Link
                    href="/login"
                    className="inline-flex font-body text-[13px] font-medium bg-forest-600 text-cream px-4 py-[7px] rounded-full w-fit hover:bg-forest-800 transition-colors"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Sign In
                  </Link>
                )}
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  )
}
