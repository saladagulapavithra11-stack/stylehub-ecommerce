'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Minus, Plus, X, ShoppingBag, ArrowRight, Tag } from 'lucide-react'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Separator } from '@/components/ui/separator'
import { useCart } from '@/lib/context/cart-context'
import { getFeaturedProducts } from '@/lib/data/products'
import { ProductGrid } from '@/components/products/product-grid'
import { toast } from 'sonner'

export default function CartPage() {
  const { items, itemCount, subtotal, shipping, tax, total, updateQuantity, removeItem, clearCart } = useCart()
  const [promoCode, setPromoCode] = useState('')
  const [promoApplied, setPromoApplied] = useState(false)

  const featuredProducts = getFeaturedProducts().slice(0, 4)

  const handleApplyPromo = () => {
    if (promoCode.toLowerCase() === 'save10') {
      setPromoApplied(true)
      toast.success('Promo code applied!')
    } else {
      toast.error('Invalid promo code')
    }
  }

  const discount = promoApplied ? subtotal * 0.1 : 0
  const finalTotal = total - discount

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-center text-center">
          <div className="flex h-24 w-24 items-center justify-center rounded-full bg-muted">
            <ShoppingBag className="h-12 w-12 text-muted-foreground" />
          </div>
          <h1 className="mt-6 text-2xl font-bold">Your bag is empty</h1>
          <p className="mt-2 text-muted-foreground">
            Looks like you haven&apos;t added anything to your bag yet
          </p>
          <Button asChild className="mt-6" size="lg">
            <Link href="/products">Start Shopping</Link>
          </Button>
        </div>

        {/* Featured Products */}
        <section className="mt-16 border-t border-border pt-16">
          <h2 className="mb-6 text-2xl font-bold">You Might Like</h2>
          <ProductGrid products={featuredProducts} columns={4} />
        </section>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold tracking-tight">Shopping Bag</h1>
      <p className="mt-2 text-muted-foreground">{itemCount} item{itemCount !== 1 ? 's' : ''} in your bag</p>

      <div className="mt-8 lg:grid lg:grid-cols-12 lg:gap-12">
        {/* Cart Items */}
        <div className="lg:col-span-7">
          <div className="divide-y divide-border">
            {items.map((item) => (
              <div key={item.id} className="flex gap-4 py-6 sm:gap-6">
                {/* Product Image */}
                <Link
                  href={`/products/${item.product.slug}`}
                  className="relative aspect-[3/4] w-24 flex-shrink-0 overflow-hidden rounded-lg bg-muted sm:w-32"
                >
                  <Image
                    src={item.product.images[0]}
                    alt={item.product.name}
                    fill
                    className="object-cover"
                  />
                </Link>

                {/* Product Details */}
                <div className="flex flex-1 flex-col">
                  <div className="flex items-start justify-between">
                    <div>
                      <Link
                        href={`/products/${item.product.slug}`}
                        className="font-medium hover:underline"
                      >
                        {item.product.name}
                      </Link>
                      <p className="mt-1 text-sm text-muted-foreground">
                        Size: {item.size}
                      </p>
                      <div className="mt-1 flex items-center gap-2 text-sm text-muted-foreground">
                        <span>Color: {item.color.name}</span>
                        <span
                          className="h-3 w-3 rounded-full border border-border"
                          style={{ backgroundColor: item.color.hex }}
                        />
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8"
                      onClick={() => removeItem(item.id)}
                      aria-label="Remove item"
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>

                  <div className="mt-auto flex items-center justify-between pt-4">
                    {/* Quantity Controls */}
                    <div className="flex items-center rounded-lg border border-border">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-9 w-9 rounded-none rounded-l-lg"
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        disabled={item.quantity <= 1}
                      >
                        <Minus className="h-4 w-4" />
                      </Button>
                      <span className="w-12 text-center text-sm">{item.quantity}</span>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-9 w-9 rounded-none rounded-r-lg"
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      >
                        <Plus className="h-4 w-4" />
                      </Button>
                    </div>

                    {/* Price */}
                    <div className="text-right">
                      <p className="font-medium">
                        ${(item.product.price * item.quantity).toFixed(2)}
                      </p>
                      {item.quantity > 1 && (
                        <p className="text-sm text-muted-foreground">
                          ${item.product.price} each
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Clear Cart */}
          <div className="mt-6">
            <Button variant="outline" onClick={clearCart}>
              Clear Bag
            </Button>
          </div>
        </div>

        {/* Order Summary */}
        <div className="mt-8 lg:col-span-5 lg:mt-0">
          <div className="rounded-lg border border-border bg-muted/30 p-6">
            <h2 className="text-lg font-semibold">Order Summary</h2>

            <div className="mt-6 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Shipping</span>
                <span>{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
              </div>
              {shipping === 0 && (
                <p className="text-sm text-green-600">
                  You qualify for free shipping!
                </p>
              )}
              {shipping > 0 && (
                <p className="text-sm text-muted-foreground">
                  Add ${(150 - subtotal).toFixed(2)} more for free shipping
                </p>
              )}
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Estimated Tax</span>
                <span>${tax.toFixed(2)}</span>
              </div>
              {promoApplied && (
                <div className="flex items-center justify-between text-green-600">
                  <span>Discount (10%)</span>
                  <span>-${discount.toFixed(2)}</span>
                </div>
              )}

              <Separator />

              <div className="flex items-center justify-between text-lg font-semibold">
                <span>Total</span>
                <span>${finalTotal.toFixed(2)}</span>
              </div>
            </div>

            {/* Promo Code */}
            <div className="mt-6">
              <label className="text-sm font-medium">Promo Code</label>
              <div className="mt-2 flex gap-2">
                <div className="relative flex-1">
                  <Tag className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    type="text"
                    placeholder="Enter code"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    className="pl-9"
                    disabled={promoApplied}
                  />
                </div>
                <Button
                  variant="outline"
                  onClick={handleApplyPromo}
                  disabled={!promoCode || promoApplied}
                >
                  Apply
                </Button>
              </div>
              <p className="mt-2 text-xs text-muted-foreground">
                Try &quot;SAVE10&quot; for 10% off
              </p>
            </div>

            {/* Checkout Button */}
            <Button asChild className="mt-6 w-full" size="lg">
              <Link href="/checkout">
                Proceed to Checkout
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>

            {/* Continue Shopping */}
            <div className="mt-4 text-center">
              <Link
                href="/products"
                className="text-sm text-muted-foreground underline underline-offset-4 hover:text-foreground"
              >
                Continue Shopping
              </Link>
            </div>
          </div>

          {/* Trust Badges */}
          <div className="mt-6 flex items-center justify-center gap-6 text-sm text-muted-foreground">
            <span>Secure Checkout</span>
            <span>Free Returns</span>
            <span>Fast Shipping</span>
          </div>
        </div>
      </div>
    </div>
  )
}
