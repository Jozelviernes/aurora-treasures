import { createClient } from '@/lib/supabase/server'
import type { Product, Vendor, Category } from '@/types'

// ─────────────────────────────────────────────
// PRODUCTS
// ─────────────────────────────────────────────
export async function getProducts(): Promise<Product[]> {
  const supabase = await createClient()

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
  const supabase = await createClient()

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
  const supabase = await createClient()

  // First get the category id from the slug
  const { data: category, error: categoryError } = await supabase
    .from('categories')
    .select('id')
    .eq('slug', categorySlug)
    .single()

  if (categoryError || !category) {
    console.error('getProductsByCategory error:', categoryError)
    return []
  }

  // Then get products by category id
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
  const supabase = await createClient()

  // First get the vendor id from the slug
  const { data: vendor, error: vendorError } = await supabase
    .from('vendors')
    .select('id')
    .eq('slug', vendorSlug)
    .single()

  if (vendorError || !vendor) {
    console.error('getProductsByVendor error:', vendorError)
    return []
  }

  // Then get products by vendor id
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
  const supabase = await createClient()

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
  const supabase = await createClient()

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
  const supabase = await createClient()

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
  const supabase = await createClient()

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