// ─────────────────────────────────────────────
// VENDOR
// ─────────────────────────────────────────────
export type Vendor = {
  id: string
  name: string
  slug: string
  town: string
  description: string
  logo_url: string | null
  is_approved: boolean
  created_at: string
}

// ─────────────────────────────────────────────
// CATEGORY
// ─────────────────────────────────────────────
export type Category = {
  id: string
  name: string
  slug: string
  icon: string
}

// ─────────────────────────────────────────────
// PRODUCT
// ─────────────────────────────────────────────
export type ProductBadge = 'organic' | 'local' | 'handmade' | 'new' | 'sale' | 'featured'

export type Product = {
  id: string
  name: string
  slug: string
  description: string
  price: number
  image_url: string | null
  badge: ProductBadge | null
  stock: number
  is_active: boolean
  vendor: Vendor
  category: Category
  created_at: string
}

// ─────────────────────────────────────────────
// USER
// ─────────────────────────────────────────────
export type UserRole = 'customer' | 'vendor' | 'admin'

export type Profile = {
  id: string
  email: string
  full_name: string | null
  avatar_url: string | null
  role: UserRole
  created_at: string
}

// ─────────────────────────────────────────────
// CART
// ─────────────────────────────────────────────
export type CartItem = {
  product: Product
  quantity: number
}