'use client'

import { Suspense } from 'react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { CheckCircle2, Package, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'

function SuccessContent() {
  const searchParams = useSearchParams()
  const orderNumber = searchParams.get('order') || 'SH-2024-001'

  return (
    <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="text-center">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-100">
          <CheckCircle2 className="h-12 w-12 text-green-600" />
        </div>
        
        <h1 className="mt-6 text-3xl font-bold tracking-tight">Order Confirmed!</h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Thank you for your purchase
        </p>

        <div className="mt-8 rounded-lg border border-border bg-muted/30 p-6">
          <p className="text-sm text-muted-foreground">Order Number</p>
          <p className="mt-1 text-2xl font-bold">{orderNumber}</p>
        </div>

        <div className="mt-8 space-y-4 text-left">
          <div className="rounded-lg border border-border p-4">
            <div className="flex items-center gap-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-muted">
                <Package className="h-5 w-5" />
              </div>
              <div>
                <p className="font-medium">We&apos;re preparing your order</p>
                <p className="text-sm text-muted-foreground">
                  You&apos;ll receive a confirmation email with tracking details once your order ships.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 space-y-3">
          <Button asChild className="w-full" size="lg">
            <Link href="/account/orders">
              View Order Status
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
          <Button asChild variant="outline" className="w-full" size="lg">
            <Link href="/products">Continue Shopping</Link>
          </Button>
        </div>

        <div className="mt-8 rounded-lg bg-muted p-4">
          <p className="text-sm text-muted-foreground">
            Questions about your order? Contact us at{' '}
            <a href="mailto:support@stylehub.com" className="font-medium text-foreground hover:underline">
              support@stylehub.com
            </a>
          </p>
        </div>
      </div>
    </div>
  )
}

export default function CheckoutSuccessPage() {
  return (
    <Suspense fallback={
      <div className="flex min-h-[50vh] items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-muted border-t-foreground" />
      </div>
    }>
      <SuccessContent />
    </Suspense>
  )
}
