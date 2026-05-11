'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Check, CreditCard, Truck, Loader2, Lock, ChevronLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Separator } from '@/components/ui/separator'
import { useCart } from '@/lib/context/cart-context'
import { useAuth } from '@/lib/context/auth-context'
import { toast } from 'sonner'
import { cn } from '@/lib/utils'

const shippingSchema = z.object({
  email: z.string().email('Please enter a valid email'),
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  address1: z.string().min(1, 'Address is required'),
  address2: z.string().optional(),
  city: z.string().min(1, 'City is required'),
  state: z.string().min(1, 'State is required'),
  zipCode: z.string().min(1, 'ZIP code is required'),
  country: z.string().min(1, 'Country is required'),
  phone: z.string().min(1, 'Phone is required'),
})

const paymentSchema = z.object({
  cardNumber: z.string().min(16, 'Please enter a valid card number'),
  expiry: z.string().min(5, 'Please enter a valid expiry date'),
  cvc: z.string().min(3, 'Please enter a valid CVC'),
  nameOnCard: z.string().min(1, 'Name on card is required'),
})

type ShippingForm = z.infer<typeof shippingSchema>
type PaymentForm = z.infer<typeof paymentSchema>

const steps = [
  { id: 'shipping', name: 'Shipping', icon: Truck },
  { id: 'payment', name: 'Payment', icon: CreditCard },
  { id: 'review', name: 'Review', icon: Check },
]

export default function CheckoutPage() {
  const router = useRouter()
  const { items, subtotal, shipping, tax, total, clearCart } = useCart()
  const { user, addOrder, addresses, addAddress } = useAuth()
  const [currentStep, setCurrentStep] = useState(0)
  const [shippingData, setShippingData] = useState<ShippingForm | null>(null)
  const [paymentData, setPaymentData] = useState<PaymentForm | null>(null)
  const [isProcessing, setIsProcessing] = useState(false)
  const [shippingMethod, setShippingMethod] = useState('standard')

  const defaultAddress = addresses.find((a) => a.isDefault)

  const shippingForm = useForm<ShippingForm>({
    resolver: zodResolver(shippingSchema),
    defaultValues: defaultAddress
      ? {
          email: user?.email || '',
          firstName: defaultAddress.firstName,
          lastName: defaultAddress.lastName,
          address1: defaultAddress.address1,
          address2: defaultAddress.address2 || '',
          city: defaultAddress.city,
          state: defaultAddress.state,
          zipCode: defaultAddress.zipCode,
          country: defaultAddress.country,
          phone: defaultAddress.phone,
        }
      : {
          email: user?.email || '',
          country: 'United States',
        },
  })

  const paymentForm = useForm<PaymentForm>({
    resolver: zodResolver(paymentSchema),
  })

  const handleShippingSubmit = (data: ShippingForm) => {
    setShippingData(data)
    setCurrentStep(1)
  }

  const handlePaymentSubmit = (data: PaymentForm) => {
    setPaymentData(data)
    setCurrentStep(2)
  }

  const handlePlaceOrder = async () => {
    if (!shippingData || !paymentData) return

    setIsProcessing(true)
    
    // Simulate order processing
    await new Promise((resolve) => setTimeout(resolve, 2000))

    const shippingAddress = {
      id: `addr-${Date.now()}`,
      firstName: shippingData.firstName,
      lastName: shippingData.lastName,
      address1: shippingData.address1,
      address2: shippingData.address2,
      city: shippingData.city,
      state: shippingData.state,
      zipCode: shippingData.zipCode,
      country: shippingData.country,
      phone: shippingData.phone,
      isDefault: false,
    }

    // Save address if user is logged in
    if (user && !defaultAddress) {
      addAddress({ ...shippingAddress, isDefault: true })
    }

    // Create order
    const order = addOrder({
      items: items.map((item) => ({
        id: item.id,
        productId: item.product.id,
        productName: item.product.name,
        productImage: item.product.images[0],
        price: item.product.price,
        quantity: item.quantity,
        size: item.size,
        color: item.color,
      })),
      status: 'pending',
      shippingAddress,
      billingAddress: shippingAddress,
      paymentMethod: `Card ending in ${paymentData.cardNumber.slice(-4)}`,
      subtotal,
      shipping: shippingMethod === 'express' ? 15 : shipping,
      tax,
      discount: 0,
      total: total + (shippingMethod === 'express' ? 15 - shipping : 0),
    })

    clearCart()
    setIsProcessing(false)
    toast.success('Order placed successfully!')
    router.push(`/checkout/success?order=${order.orderNumber}`)
  }

  if (items.length === 0) {
    router.push('/cart')
    return null
  }

  const finalShipping = shippingMethod === 'express' ? 15 : shipping
  const finalTotal = subtotal + finalShipping + tax

  return (
    <div className="min-h-screen bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <Link href="/cart" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
            <ChevronLeft className="h-4 w-4" />
            Back to cart
          </Link>
          <Link href="/" className="text-xl font-bold">STYLEHUB</Link>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Lock className="h-4 w-4" />
            Secure Checkout
          </div>
        </div>

        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-center">
            {steps.map((step, index) => (
              <div key={step.id} className="flex items-center">
                <div
                  className={cn(
                    'flex items-center gap-2',
                    index <= currentStep ? 'text-foreground' : 'text-muted-foreground'
                  )}
                >
                  <div
                    className={cn(
                      'flex h-8 w-8 items-center justify-center rounded-full text-sm font-medium',
                      index < currentStep
                        ? 'bg-foreground text-background'
                        : index === currentStep
                        ? 'border-2 border-foreground'
                        : 'border-2 border-muted-foreground'
                    )}
                  >
                    {index < currentStep ? <Check className="h-4 w-4" /> : index + 1}
                  </div>
                  <span className="hidden text-sm font-medium sm:block">{step.name}</span>
                </div>
                {index < steps.length - 1 && (
                  <div
                    className={cn(
                      'mx-4 h-0.5 w-12 sm:w-24',
                      index < currentStep ? 'bg-foreground' : 'bg-muted-foreground/30'
                    )}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="lg:grid lg:grid-cols-12 lg:gap-12">
          {/* Main Content */}
          <div className="lg:col-span-7">
            {/* Shipping Step */}
            {currentStep === 0 && (
              <div className="rounded-lg border border-border bg-background p-6">
                <h2 className="mb-6 text-lg font-semibold">Shipping Information</h2>
                <form onSubmit={shippingForm.handleSubmit(handleShippingSubmit)} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      {...shippingForm.register('email')}
                      className={shippingForm.formState.errors.email ? 'border-red-500' : ''}
                    />
                    {shippingForm.formState.errors.email && (
                      <p className="text-sm text-red-500">{shippingForm.formState.errors.email.message}</p>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="firstName">First Name</Label>
                      <Input id="firstName" {...shippingForm.register('firstName')} />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lastName">Last Name</Label>
                      <Input id="lastName" {...shippingForm.register('lastName')} />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="address1">Address</Label>
                    <Input id="address1" {...shippingForm.register('address1')} />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="address2">Apartment, suite, etc. (optional)</Label>
                    <Input id="address2" {...shippingForm.register('address2')} />
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="city">City</Label>
                      <Input id="city" {...shippingForm.register('city')} />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="state">State</Label>
                      <Input id="state" {...shippingForm.register('state')} />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="zipCode">ZIP Code</Label>
                      <Input id="zipCode" {...shippingForm.register('zipCode')} />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone</Label>
                    <Input id="phone" type="tel" {...shippingForm.register('phone')} />
                  </div>

                  {/* Shipping Method */}
                  <div className="mt-6">
                    <Label className="mb-3 block">Shipping Method</Label>
                    <RadioGroup value={shippingMethod} onValueChange={setShippingMethod}>
                      <div className="flex items-center justify-between rounded-lg border border-border p-4">
                        <div className="flex items-center gap-3">
                          <RadioGroupItem value="standard" id="standard" />
                          <div>
                            <Label htmlFor="standard" className="font-medium">Standard Shipping</Label>
                            <p className="text-sm text-muted-foreground">5-7 business days</p>
                          </div>
                        </div>
                        <span className="font-medium">{subtotal >= 150 ? 'Free' : '$12.00'}</span>
                      </div>
                      <div className="mt-2 flex items-center justify-between rounded-lg border border-border p-4">
                        <div className="flex items-center gap-3">
                          <RadioGroupItem value="express" id="express" />
                          <div>
                            <Label htmlFor="express" className="font-medium">Express Shipping</Label>
                            <p className="text-sm text-muted-foreground">2-3 business days</p>
                          </div>
                        </div>
                        <span className="font-medium">$15.00</span>
                      </div>
                    </RadioGroup>
                  </div>

                  <Button type="submit" className="w-full" size="lg">
                    Continue to Payment
                  </Button>
                </form>
              </div>
            )}

            {/* Payment Step */}
            {currentStep === 1 && (
              <div className="rounded-lg border border-border bg-background p-6">
                <h2 className="mb-6 text-lg font-semibold">Payment Information</h2>
                <form onSubmit={paymentForm.handleSubmit(handlePaymentSubmit)} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="cardNumber">Card Number</Label>
                    <Input
                      id="cardNumber"
                      placeholder="1234 5678 9012 3456"
                      {...paymentForm.register('cardNumber')}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="nameOnCard">Name on Card</Label>
                    <Input id="nameOnCard" {...paymentForm.register('nameOnCard')} />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="expiry">Expiry Date</Label>
                      <Input id="expiry" placeholder="MM/YY" {...paymentForm.register('expiry')} />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="cvc">CVC</Label>
                      <Input id="cvc" placeholder="123" {...paymentForm.register('cvc')} />
                    </div>
                  </div>

                  <p className="text-xs text-muted-foreground">
                    This is a demo. No real payment will be processed.
                  </p>

                  <div className="flex gap-3">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setCurrentStep(0)}
                    >
                      Back
                    </Button>
                    <Button type="submit" className="flex-1" size="lg">
                      Review Order
                    </Button>
                  </div>
                </form>
              </div>
            )}

            {/* Review Step */}
            {currentStep === 2 && shippingData && paymentData && (
              <div className="space-y-6">
                <div className="rounded-lg border border-border bg-background p-6">
                  <h2 className="mb-4 text-lg font-semibold">Shipping Address</h2>
                  <p className="text-muted-foreground">
                    {shippingData.firstName} {shippingData.lastName}<br />
                    {shippingData.address1}<br />
                    {shippingData.address2 && <>{shippingData.address2}<br /></>}
                    {shippingData.city}, {shippingData.state} {shippingData.zipCode}<br />
                    {shippingData.country}
                  </p>
                  <Button variant="link" className="mt-2 h-auto p-0" onClick={() => setCurrentStep(0)}>
                    Edit
                  </Button>
                </div>

                <div className="rounded-lg border border-border bg-background p-6">
                  <h2 className="mb-4 text-lg font-semibold">Payment Method</h2>
                  <p className="text-muted-foreground">
                    Card ending in {paymentData.cardNumber.slice(-4)}
                  </p>
                  <Button variant="link" className="mt-2 h-auto p-0" onClick={() => setCurrentStep(1)}>
                    Edit
                  </Button>
                </div>

                <div className="rounded-lg border border-border bg-background p-6">
                  <h2 className="mb-4 text-lg font-semibold">Order Items</h2>
                  <div className="divide-y divide-border">
                    {items.map((item) => (
                      <div key={item.id} className="flex gap-4 py-4 first:pt-0 last:pb-0">
                        <div className="relative h-16 w-16 flex-shrink-0 overflow-hidden rounded-lg bg-muted">
                          <Image
                            src={item.product.images[0]}
                            alt={item.product.name}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <div className="flex-1">
                          <p className="font-medium">{item.product.name}</p>
                          <p className="text-sm text-muted-foreground">
                            {item.size} / {item.color.name} / Qty: {item.quantity}
                          </p>
                        </div>
                        <p className="font-medium">${(item.product.price * item.quantity).toFixed(2)}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex gap-3">
                  <Button variant="outline" onClick={() => setCurrentStep(1)}>
                    Back
                  </Button>
                  <Button
                    className="flex-1"
                    size="lg"
                    onClick={handlePlaceOrder}
                    disabled={isProcessing}
                  >
                    {isProcessing ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Processing...
                      </>
                    ) : (
                      `Place Order - $${finalTotal.toFixed(2)}`
                    )}
                  </Button>
                </div>
              </div>
            )}
          </div>

          {/* Order Summary Sidebar */}
          <div className="mt-8 lg:col-span-5 lg:mt-0">
            <div className="sticky top-24 rounded-lg border border-border bg-background p-6">
              <h2 className="text-lg font-semibold">Order Summary</h2>

              {/* Items Preview */}
              <div className="mt-4 max-h-48 space-y-3 overflow-y-auto">
                {items.map((item) => (
                  <div key={item.id} className="flex gap-3">
                    <div className="relative h-12 w-12 flex-shrink-0 overflow-hidden rounded bg-muted">
                      <Image
                        src={item.product.images[0]}
                        alt={item.product.name}
                        fill
                        className="object-cover"
                      />
                      <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-foreground text-xs text-background">
                        {item.quantity}
                      </span>
                    </div>
                    <div className="flex-1 text-sm">
                      <p className="font-medium line-clamp-1">{item.product.name}</p>
                      <p className="text-muted-foreground">{item.size} / {item.color.name}</p>
                    </div>
                    <p className="text-sm font-medium">${(item.product.price * item.quantity).toFixed(2)}</p>
                  </div>
                ))}
              </div>

              <Separator className="my-4" />

              {/* Totals */}
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Shipping</span>
                  <span>{finalShipping === 0 ? 'Free' : `$${finalShipping.toFixed(2)}`}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Tax</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
                <Separator />
                <div className="flex justify-between text-lg font-semibold">
                  <span>Total</span>
                  <span>${finalTotal.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
