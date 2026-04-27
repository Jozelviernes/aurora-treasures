import Link from 'next/link'
import { ArrowRight, CheckCircle } from 'lucide-react'

const guidelines = [
  'Products should be locally made, grown, sourced, or strongly connected to Aurora Province.',
  'Use clear product names, accurate pricing, honest stock counts, and real product photos when available.',
  'Keep orders updated promptly after payment so customers know what to expect.',
  'Avoid prohibited, unsafe, counterfeit, or misleading items.',
]

export default function VendorGuidelinesPage() {
  return (
    <div className="min-h-screen bg-cream">
      <div className="max-w-[900px] mx-auto px-6 lg:px-8 py-12">
        <div className="mb-8">
          <p className="font-body text-[12px] uppercase tracking-widest text-[#5A7060]">
            Vendors
          </p>
          <h1 className="font-display font-bold text-[36px] text-bark">
            Vendor Guidelines
          </h1>
          <p className="font-body text-[15px] text-[#5A7060] leading-relaxed mt-3 max-w-2xl">
            Aurora Treasures is built for trustworthy local selling. These rules keep the marketplace clear, fair, and easy for customers to shop.
          </p>
        </div>

        <div className="bg-white rounded-[16px] border border-forest-100 p-6 mb-8">
          <div className="flex flex-col gap-4">
            {guidelines.map((guideline) => (
              <div key={guideline} className="flex gap-3">
                <CheckCircle size={18} className="text-forest-600 flex-shrink-0 mt-0.5" />
                <p className="font-body text-[14px] text-[#5A7060] leading-relaxed">
                  {guideline}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-forest-600 rounded-[16px] px-6 py-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="font-display font-semibold text-[22px] text-cream">
              Ready to sell?
            </h2>
            <p className="font-body text-[13px] text-[#C0DDB0] mt-1">
              Submit your vendor application and wait for admin approval.
            </p>
          </div>
          <Link
            href="/vendor-register"
            className="inline-flex items-center justify-center gap-2 bg-amber-600 text-white font-body text-[14px] font-medium px-5 py-3 rounded-full hover:bg-amber-800 transition-colors"
          >
            Apply as Vendor
            <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </div>
  )
}
