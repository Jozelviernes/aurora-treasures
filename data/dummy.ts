import type { Category, Vendor, Product } from '@/types'

// ─────────────────────────────────────────────
// CATEGORIES
// ─────────────────────────────────────────────
export const categories: Category[] = [
  { id: 'cat-1', name: 'Organic Produce',  slug: 'organic-produce',  icon: '🌿' },
  { id: 'cat-2', name: 'Handmade Crafts',  slug: 'handmade-crafts',  icon: '🪡' },
  { id: 'cat-3', name: 'Specialty Coffee', slug: 'specialty-coffee', icon: '☕' },
  { id: 'cat-4', name: 'Artisanal Foods',  slug: 'artisanal-foods',  icon: '🍯' },
  { id: 'cat-5', name: 'Woven Goods',      slug: 'woven-goods',      icon: '🧺' },
]

// ─────────────────────────────────────────────
// VENDORS
// ─────────────────────────────────────────────
export const vendors: Vendor[] = [
  {
    id: 'vendor-1',
    name: 'Baler Highlands Farm',
    slug: 'baler-highlands-farm',
    town: 'Baler',
    description: 'Fresh organic produce from the highlands of Baler, Aurora.',
    logo_url: null,
    is_approved: true,
    created_at: '2024-01-01T00:00:00Z',
  },
  {
    id: 'vendor-2',
    name: 'Aurora Weave Studio',
    slug: 'aurora-weave-studio',
    town: 'Maria Aurora',
    description: 'Traditional Aeta-inspired woven crafts and textiles.',
    logo_url: null,
    is_approved: true,
    created_at: '2024-01-05T00:00:00Z',
  },
  {
    id: 'vendor-3',
    name: 'Sierra Madre Coffee Co.',
    slug: 'sierra-madre-coffee',
    town: 'San Luis',
    description: 'Single-origin coffee grown in the shadow of the Sierra Madre.',
    logo_url: null,
    is_approved: true,
    created_at: '2024-01-10T00:00:00Z',
  },
]

// ─────────────────────────────────────────────
// PRODUCTS
// ─────────────────────────────────────────────
export const products: Product[] = [
  {
    id: 'prod-1',
    name: 'Wild Honey – Raw & Unfiltered',
    slug: 'wild-honey-raw-unfiltered',
    description: 'Harvested from the forests of Aurora, this raw honey retains all its natural enzymes and pollen.',
    price: 380,
    image_url: null,
    badge: 'organic',
    stock: 24,
    is_active: true,
    vendor: vendors[0],
    category: categories[3],
    created_at: '2024-02-01T00:00:00Z',
  },
  {
    id: 'prod-2',
    name: 'Handwoven Banig Mat',
    slug: 'handwoven-banig-mat',
    description: 'Traditional Filipino sleeping mat made from pandan leaves by local Aeta weavers.',
    price: 950,
    image_url: null,
    badge: 'handmade',
    stock: 10,
    is_active: true,
    vendor: vendors[1],
    category: categories[4],
    created_at: '2024-02-03T00:00:00Z',
  },
  {
    id: 'prod-3',
    name: 'Sierra Madre Drip Blend 250g',
    slug: 'sierra-madre-drip-blend',
    description: 'Medium roast single-origin coffee with notes of dark chocolate and citrus.',
    price: 520,
    image_url: null,
    badge: 'local',
    stock: 50,
    is_active: true,
    vendor: vendors[2],
    category: categories[2],
    created_at: '2024-02-05T00:00:00Z',
  },
  {
    id: 'prod-4',
    name: 'Organic Sweet Potato (1kg)',
    slug: 'organic-sweet-potato',
    description: 'Chemical-free kamote from Baler highlands. Naturally sweet, perfect for kakanin.',
    price: 120,
    image_url: null,
    badge: 'organic',
    stock: 100,
    is_active: true,
    vendor: vendors[0],
    category: categories[0],
    created_at: '2024-02-07T00:00:00Z',
  },
  {
    id: 'prod-5',
    name: 'Woven Abaca Basket',
    slug: 'woven-abaca-basket',
    description: 'Hand-crafted abaca basket, ideal for storage or as a home decor piece.',
    price: 680,
    image_url: null,
    badge: 'new',
    stock: 15,
    is_active: true,
    vendor: vendors[1],
    category: categories[1],
    created_at: '2024-02-10T00:00:00Z',
  },
  {
    id: 'prod-6',
    name: 'Cold Brew Concentrate 500ml',
    slug: 'cold-brew-concentrate',
    description: 'Ready-to-dilute cold brew made from Sierra Madre beans. Smooth, low-acid, and perfect chilled.',
    price: 290,
    image_url: null,
    badge: 'featured',
    stock: 30,
    is_active: true,
    vendor: vendors[2],
    category: categories[2],
    created_at: '2024-02-12T00:00:00Z',
  },
]

// ─────────────────────────────────────────────
// HELPER FUNCTIONS
// ─────────────────────────────────────────────
export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug)
}

export function getVendorBySlug(slug: string): Vendor | undefined {
  return vendors.find((v) => v.slug === slug)
}

export function getProductsByCategory(categorySlug: string): Product[] {
  return products.filter((p) => p.category.slug === categorySlug)
}

export function getProductsByVendor(vendorSlug: string): Product[] {
  return products.filter((p) => p.vendor.slug === vendorSlug)
}