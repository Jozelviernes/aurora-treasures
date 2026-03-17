import type { Metadata } from 'next'
import './globals.css'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'

export const metadata: Metadata = {
  title: {
    default: 'Aurora Treasures',
    template: '%s | Aurora Treasures',
  },
  description: 'Fresh from the heart of Aurora Province. Discover handmade crafts, organic produce, specialty coffee, and artisanal products from local vendors.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-cream font-body text-bark antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}