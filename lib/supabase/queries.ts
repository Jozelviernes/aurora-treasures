import { createClient as createServerClient } from '@/lib/supabase/server'
import { createClient as createBrowserClient } from '@supabase/supabase-js'
import type { Product, Vendor, Category } from '@/types'

// ─────────────────────────────────────────────
// PUBLIC CLIENT
// Used in generateStaticParams — runs at build time
// No cookies needed — only fetches public data
// ─────────────────────────────────────────────
function createPublicClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  )
}

// ─────────────────────────────────────────────
// STATIC PARAMS
// Used in generateStaticParams only
// Plain client without cookies — safe at build time
// ─────────────────────────────────────────────
export async function getProductSlugs(): Promise<{ slug: string }[]> {
  const supabase = createPublicClient()
  const { data } = await supabase
    .from('products')
    .select('slug')
    .eq('is_active', true)
  return data ?? []
}

export async function getVendorSlugs(): Promise<{ slug: string }[]> {
  const supabase = createPublicClient()
  const { data } = await supabase
    .from('vendors')
    .select('slug')
    .eq('is_approved', true)
  return data ?? []
}

export async function getCategorySlugs(): Promise<{ slug: string }[]> {
  const supabase = createPublicClient()
  const { data } = await supabase
    .from('categories')
    .select('slug')
  return data ?? []
}

// ─────────────────────────────────────────────
// PRODUCTS
// ─────────────────────────────────────────────
export async function getProducts(): Promise<Product[]> {
  const supabase = await createServerClient()

  const { data, error } = await supabase
    .from('products')
    .select(`
      *,
      vendor:vendors(*),
      category:categories(*)
    `)
    .eq('is_active', true)
    .order('created_at', { ascending: false })

  if (error) {
    console.error('getProducts error:', error)
    return []
  }

  return data as Product[]
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  const supabase = await createServerClient()

  const { data, error } = await supabase
    .from('products')
    .select(`
      *,
      vendor:vendors(*),
      category:categories(*)
    `)
    .eq('slug', slug)
    .eq('is_active', true)
    .single()

  if (error) {
    console.error('getProductBySlug error:', error)
    return null
  }

  return data as Product
}

export async function getProductsByCategory(categorySlug: string): Promise<Product[]> {
  const supabase = await createServerClient()

  // Step 1 — get category id from slug
  const { data: category, error: categoryError } = await supabase
    .from('categories')
    .select('id')
    .eq('slug', categorySlug)
    .single()

  if (categoryError || !category) {
    console.error('getProductsByCategory error:', categoryError)
    return []
  }

  // Step 2 — get products by category id
  const { data, error } = await supabase
    .from('products')
    .select(`
      *,
      vendor:vendors(*),
      category:categories(*)
    `)
    .eq('is_active', true)
    .eq('category_id', category.id)
    .order('created_at', { ascending: false })

  if (error) {
    console.error('getProductsByCategory error:', error)
    return []
  }

  return data as Product[]
}

export async function getProductsByVendor(vendorSlug: string): Promise<Product[]> {
  const supabase = await createServerClient()

  // Step 1 — get vendor id from slug
  const { data: vendor, error: vendorError } = await supabase
    .from('vendors')
    .select('id')
    .eq('slug', vendorSlug)
    .single()

  if (vendorError || !vendor) {
    console.error('getProductsByVendor error:', vendorError)
    return []
  }

  // Step 2 — get products by vendor id
  const { data, error } = await supabase
    .from('products')
    .select(`
      *,
      vendor:vendors(*),
      category:categories(*)
    `)
    .eq('is_active', true)
    .eq('vendor_id', vendor.id)
    .order('created_at', { ascending: false })

  if (error) {
    console.error('getProductsByVendor error:', error)
    return []
  }

  return data as Product[]
}

// ─────────────────────────────────────────────
// VENDORS
// ─────────────────────────────────────────────
export async function getVendors(): Promise<Vendor[]> {
  const supabase = await createServerClient()

  const { data, error } = await supabase
    .from('vendors')
    .select('*')
    .eq('is_approved', true)
    .order('created_at', { ascending: false })

  if (error) {
    console.error('getVendors error:', error)
    return []
  }

  return data as Vendor[]
}

export async function getVendorBySlug(slug: string): Promise<Vendor | null> {
  const supabase = await createServerClient()

  const { data, error } = await supabase
    .from('vendors')
    .select('*')
    .eq('slug', slug)
    .eq('is_approved', true)
    .single()

  if (error) {
    console.error('getVendorBySlug error:', error)
    return null
  }

  return data as Vendor
}

// ─────────────────────────────────────────────
// CATEGORIES
// ─────────────────────────────────────────────
export async function getCategories(): Promise<Category[]> {
  const supabase = await createServerClient()

  const { data, error } = await supabase
    .from('categories')
    .select('*')
    .order('name', { ascending: true })

  if (error) {
    console.error('getCategories error:', error)
    return []
  }

  return data as Category[]
}

export async function getCategoryBySlug(slug: string): Promise<Category | null> {
  const supabase = await createServerClient()

  const { data, error } = await supabase
    .from('categories')
    .select('*')
    .eq('slug', slug)
    .single()

  if (error) {
    console.error('getCategoryBySlug error:', error)
    return null
  }

  return data as Category
}