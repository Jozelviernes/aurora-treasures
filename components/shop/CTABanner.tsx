import Link from 'next/link'
import { ArrowRight, Store } from 'lucide-react'

export default function CTABanner() {
  return (
    <section className="py-16 bg-cream">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
        <div
          className="relative rounded-[24px] overflow-hidden px-8 py-14 lg:px-16"
          style={{
            background: 'linear-gradient(135deg, #1E4D2B 0%, #163820 60%, #1A3A22 100%)',
          }}
        >
          {/* Decorative circles */}
          <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-white opacity-[0.03] -translate-y-1/2 translate-x-1/4" />
          <div className="absolute bottom-0 left-0 w-48 h-48 rounded-full bg-white opacity-[0.03] translate-y-1/2 -translate-x-1/4" />

          <div className="relative flex flex-col lg:flex-row items-center justify-between gap-8">

            {/* Left Content */}
            <div className="flex flex-col gap-4 text-center lg:text-left">
              <div className="flex items-center gap-2 justify-center lg:justify-start">
                <Store size={16} className="text-amber-400" />
                <span className="font-body text-[11px] font-medium uppercase tracking-widest text-amber-400">
                  For Local Vendors
                </span>
              </div>

              <h2 className="font-display font-bold text-[32px] lg:text-[38px] leading-tight text-cream">
                Sell your products to{' '}
                <span className="text-amber-400 italic">
                  all of Aurora
                </span>
              </h2>

              <p className="font-body font-light text-[15px] text-[#A0BCA8] leading-relaxed max-w-lg">
                Join our growing community of local vendors. Reach customers
                across Aurora Province and beyond. Setup is free and easy.
              </p>

              {/* Perks */}
              <div className="flex flex-wrap gap-3 justify-center lg:justify-start">
                {[
                  'Free to join',
                  'Easy product management',
                  'Direct customer reach',
                ].map((perk) => (
                  <span
                    key={perk}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white/10 text-cream font-body text-[12px] rounded-full border border-white/20"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400 inline-block" />
                    {perk}
                  </span>
                ))}
              </div>
            </div>

            {/* Right CTA */}
            <div className="flex flex-col items-center gap-3 flex-shrink-0">
              <Link
                href="/vendor/register"
                className="inline-flex items-center gap-2 bg-amber-600 text-white font-body text-[14px] font-medium px-7 py-4 rounded-full hover:bg-amber-800 transition-colors whitespace-nowrap"
              >
                Start Selling Today
                <ArrowRight size={16} />
              </Link>
              <Link
                href="/vendor/guidelines"
                className="font-body text-[12px] text-[#A0BCA8] hover:text-cream transition-colors underline underline-offset-4"
              >
                Read vendor guidelines
              </Link>
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}