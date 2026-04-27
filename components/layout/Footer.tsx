import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-bark text-cream">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-8 py-12">

        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-8 border-b border-forest-800">

          {/* Brand */}
          <div className="md:col-span-2">
            <span className="font-display font-bold text-lg text-cream">
              Aurora{' '}
              <span className="text-amber-600 italic">Treasures</span>
            </span>
            <p className="mt-3 font-body text-[12px] text-[#A0BCA8] leading-relaxed max-w-xs">
              Fresh from the heart of Aurora Province. Supporting local vendors,
              artisans, and farmers across Aurora.
            </p>
          </div>

          {/* Shop Links */}
          <div>
            <h4 className="font-body text-[11px] font-medium uppercase tracking-widest text-[#A0BCA8] mb-4">
              Shop
            </h4>
            <ul className="flex flex-col gap-2">
              {[
                { label: 'All Products', href: '/products' },
                { label: 'Categories',   href: '/categories' },
                { label: 'Vendors',      href: '/vendors' },
                { label: 'New Arrivals', href: '/products?badge=new' },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-body text-[12px] text-[#A0BCA8] hover:text-cream transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Vendor Links */}
          <div>
            <h4 className="font-body text-[11px] font-medium uppercase tracking-widest text-[#A0BCA8] mb-4">
              Vendors
            </h4>
            <ul className="flex flex-col gap-2">
              {[
                { label: 'Sell on Aurora Treasures', href: '/vendor-register' },
                { label: 'Vendor Dashboard',         href: '/vendor' },
                { label: 'Vendor Guidelines',        href: '/vendor/guidelines' },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-body text-[12px] text-[#A0BCA8] hover:text-cream transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-body text-[11px] text-[#6A8A72]">
            © {new Date().getFullYear()} Aurora Treasures. All rights reserved.
          </p>
          <p className="font-body text-[11px] text-[#6A8A72]">
            Made with love for Aurora Province 🌿
          </p>
        </div>

      </div>
    </footer>
  )
}
