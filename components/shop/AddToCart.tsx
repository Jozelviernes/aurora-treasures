'use client'

import { useCartStore } from '@/lib/store/cartStore'
import { ShoppingCart, Check } from 'lucide-react'
import { useState } from 'react'
import type { Product } from '@/types'

type Props = {
  product: Product
}

export default function AddToCart({ product }: Props) {
  const addItem = useCartStore((state) => state.addItem)
  const [added, setAdded] = useState(false)

  function handleAddToCart() {
    addItem(product)
    setAdded(true)

    // Reset button after 2 seconds
    setTimeout(() => setAdded(false), 2000)
  }

  return (
    <button
      onClick={handleAddToCart}
      className={`
        w-full font-body text-[14px] font-medium py-4 rounded-full
        transition-all flex items-center justify-center gap-2
        ${added
          ? 'bg-forest-600 text-cream'
          : 'bg-amber-600 text-white hover:bg-amber-800'
        }
      `}
    >
      {added ? (
        <>
          <Check size={16} />
          Added to Cart
        </>
      ) : (
        <>
          <ShoppingCart size={16} />
          Add to Cart
        </>
      )}
    </button>
  )
}