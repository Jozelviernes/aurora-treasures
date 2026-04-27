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

// ORDER
export type OrderStatus = 'pending' | 'paid' | 'cancelled' | 'failed'

export type Order = {
  id: string
  user_id: string
  stripe_session_id: string | null
  status: OrderStatus
  total_amount: number
  currency: string
  customer_email: string | null
  created_at: string
  paid_at: string | null
}

export type OrderItem = {
  id: string
  order_id: string
  product_id: string
  vendor_id: string
  product_name: string
  unit_amount: number
  quantity: number
  line_total: number
  created_at: string
  order?: Order
  product?: Product
}
