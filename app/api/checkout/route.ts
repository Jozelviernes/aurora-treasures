import { NextResponse } from 'next/server'
import Stripe from 'stripe'
import { createClient } from '@/lib/supabase/server'
import type { CartItem } from '@/types'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2026-02-25.clover',
})

type ProductRow = {
  id: string
  vendor_id: string
  name: string
  description: string
  price: number
  stock: number
  image_url: string | null
}

export async function POST(request: Request) {
  try {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json(
        { error: 'You must be logged in to checkout' },
        { status: 401 }
      )
    }

    const { items } = await request.json() as { items?: CartItem[] }

    if (!items || items.length === 0) {
      return NextResponse.json({ error: 'Cart is empty' }, { status: 400 })
    }

    const requestedItems = items
      .map((item) => ({
        productId: item.product.id,
        quantity: Number(item.quantity),
      }))
      .filter((item) => item.productId && Number.isInteger(item.quantity) && item.quantity > 0)

    if (requestedItems.length === 0) {
      return NextResponse.json(
        { error: 'Cart contains no valid items' },
        { status: 400 }
      )
    }

    const productIds = [...new Set(requestedItems.map((item) => item.productId))]
    const { data: products, error: productsError } = await supabase
      .from('products')
      .select('id, vendor_id, name, description, price, stock, image_url')
      .in('id', productIds)
      .eq('is_active', true)

    if (productsError) {
      console.error('Checkout product validation error:', productsError)
      return NextResponse.json(
        { error: 'Could not validate cart items' },
        { status: 500 }
      )
    }

    if (!products || products.length !== productIds.length) {
      return NextResponse.json(
        { error: 'Some cart items are no longer available' },
        { status: 400 }
      )
    }

    const orderItems = requestedItems.map((item) => {
      const product = products.find((p) => p.id === item.productId) as ProductRow | undefined

      if (!product) {
        throw new Error('A cart item is no longer available')
      }

      if (Number(product.stock) < item.quantity) {
        throw new Error(`${product.name} only has ${product.stock} in stock`)
      }

      return {
        product,
        quantity: item.quantity,
        lineTotal: Number(product.price) * item.quantity,
      }
    })

    const totalAmount = orderItems.reduce((sum, item) => sum + item.lineTotal, 0)

    const { data: order, error: orderError } = await supabase
      .from('orders')
      .insert({
        user_id: user.id,
        status: 'pending',
        total_amount: totalAmount,
        currency: 'php',
        customer_email: user.email ?? null,
      })
      .select('id')
      .single()

    if (orderError || !order) {
      console.error('Order create error:', orderError)
      return NextResponse.json(
        { error: 'Could not create order' },
        { status: 500 }
      )
    }

    const { error: orderItemsError } = await supabase
      .from('order_items')
      .insert(orderItems.map((item) => ({
        order_id: order.id,
        product_id: item.product.id,
        vendor_id: item.product.vendor_id,
        product_name: item.product.name,
        unit_amount: Number(item.product.price),
        quantity: item.quantity,
        line_total: item.lineTotal,
      })))

    if (orderItemsError) {
      console.error('Order items create error:', orderItemsError)
      return NextResponse.json(
        { error: 'Could not create order items' },
        { status: 500 }
      )
    }

    const lineItems = orderItems.map((item) => ({
      price_data: {
        currency: 'php',
        product_data: {
          name: item.product.name,
          description: item.product.description,
          ...(item.product.image_url && {
            images: [item.product.image_url],
          }),
        },
        unit_amount: Math.round(Number(item.product.price) * 100),
      },
      quantity: item.quantity,
    }))

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: lineItems,
      mode: 'payment',
      success_url: `${process.env.NEXT_PUBLIC_BASE_URL}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.NEXT_PUBLIC_BASE_URL}/checkout/cancel`,
      customer_email: user.email ?? undefined,
      metadata: {
        user_id: user.id,
        order_id: order.id,
      },
    })

    const { error: sessionUpdateError } = await supabase
      .from('orders')
      .update({ stripe_session_id: session.id })
      .eq('id', order.id)

    if (sessionUpdateError) {
      console.error('Order session update error:', sessionUpdateError)
    }

    return NextResponse.json({ url: session.url })
  } catch (error) {
    console.error('Checkout error:', error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to create checkout session' },
      { status: 500 }
    )
  }
}
