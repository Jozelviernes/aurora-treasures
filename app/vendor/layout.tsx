'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { LayoutDashboard, Package, Settings, Store, LogOut, ReceiptText } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'

const navItems = [
  { label: 'Dashboard',  href: '/vendor',          icon: LayoutDashboard },
  { label: 'Products',   href: '/vendor/products',  icon: Package },
  { label: 'Orders',     href: '/vendor/orders',    icon: ReceiptText },
  { label: 'Settings',   href: '/vendor/settings',  icon: Settings },
]

export default function VendorLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const pathname = usePathname()
  const router = useRouter()

  async function handleSignOut() {
    const supabase = createClient()
    await supabase.auth.signOut()
    router.push('/')
    router.refresh()
  }

  return (
    <div className="min-h-screen bg-cream flex">

      {/* Sidebar */}
      <aside className="w-60 bg-bark flex-shrink-0 flex flex-col min-h-screen sticky top-0">

        {/* Brand */}
        <div className="px-6 py-5 border-b border-forest-800">
          <Link href="/">
            <span className="font-display font-bold text-[16px] text-cream">
              Aurora{' '}
              <span className="text-amber-400 italic">Treasures</span>
            </span>
          </Link>
          <p className="font-body text-[11px] text-[#6A8A72] mt-0.5">
            Vendor Dashboard
          </p>
        </div>

        {/* Nav Items */}
        <nav className="flex-1 px-3 py-4 flex flex-col gap-1">
          {navItems.map((item) => {
            const Icon = item.icon
           const isActive = item.href === '/vendor'
  ? pathname === '/vendor'
  : pathname.startsWith(item.href)
  
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`
                  flex items-center gap-3 px-3 py-2.5 rounded-[10px]
                  font-body text-[13px] transition-colors
                  ${isActive
                    ? 'bg-forest-600 text-cream'
                    : 'text-[#A0BCA8] hover:bg-forest-800 hover:text-cream'
                  }
                `}
              >
                <Icon size={16} />
                {item.label}
              </Link>
            )
          })}
        </nav>

        {/* Bottom */}
        <div className="px-3 py-4 border-t border-forest-800 flex flex-col gap-2">
          <Link
            href="/vendor/settings"
            className="flex items-center gap-3 px-3 py-2.5 rounded-[10px] font-body text-[13px] text-[#A0BCA8] hover:bg-forest-800 hover:text-cream transition-colors"
          >
            <Store size={16} />
            My Store
          </Link>
          <button
            onClick={handleSignOut}
            className="flex items-center gap-3 px-3 py-2.5 rounded-[10px] font-body text-[13px] text-[#A0BCA8] hover:bg-forest-800 hover:text-cream transition-colors w-full text-left"
          >
            <LogOut size={16} />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        {children}
      </main>

    </div>
  )
}
