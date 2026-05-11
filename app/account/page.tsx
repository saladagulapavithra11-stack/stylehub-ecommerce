'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import { Package, MapPin, Heart, Settings, LogOut, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { useAuth } from '@/lib/context/auth-context'
import { useWishlist } from '@/lib/context/wishlist-context'

const accountLinks = [
  {
    title: 'Orders',
    description: 'Track and view your order history',
    href: '/account/orders',
    icon: Package,
  },
  {
    title: 'Addresses',
    description: 'Manage your shipping addresses',
    href: '/account/addresses',
    icon: MapPin,
  },
  {
    title: 'Wishlist',
    description: 'Items you saved for later',
    href: '/account/wishlist',
    icon: Heart,
  },
  {
    title: 'Settings',
    description: 'Update your account information',
    href: '/account/settings',
    icon: Settings,
  },
]

export default function AccountPage() {
  const router = useRouter()
  const { user, isAuthenticated, isLoading, logout, orders } = useAuth()
  const { itemCount: wishlistCount } = useWishlist()

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push('/login')
    }
  }, [isLoading, isAuthenticated, router])

  if (isLoading || !isAuthenticated) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-muted border-t-foreground" />
      </div>
    )
  }

  const recentOrder = orders[0]

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">My Account</h1>
          <p className="mt-1 text-muted-foreground">
            Welcome back, {user?.firstName}!
          </p>
        </div>
        <Button variant="outline" onClick={logout}>
          <LogOut className="mr-2 h-4 w-4" />
          Sign Out
        </Button>
      </div>

      {/* Quick Stats */}
      <div className="mb-8 grid gap-4 sm:grid-cols-3">
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Total Orders</CardDescription>
            <CardTitle className="text-3xl">{orders.length}</CardTitle>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Wishlist Items</CardDescription>
            <CardTitle className="text-3xl">{wishlistCount}</CardTitle>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Member Since</CardDescription>
            <CardTitle className="text-3xl">
              {user?.createdAt ? new Date(user.createdAt).getFullYear() : 'N/A'}
            </CardTitle>
          </CardHeader>
        </Card>
      </div>

      {/* Recent Order */}
      {recentOrder && (
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="text-lg">Recent Order</CardTitle>
            <CardDescription>
              Order {recentOrder.orderNumber} placed on{' '}
              {new Date(recentOrder.createdAt).toLocaleDateString()}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="flex -space-x-2">
                  {recentOrder.items.slice(0, 3).map((item, i) => (
                    <div
                      key={i}
                      className="h-12 w-12 rounded-lg border-2 border-background bg-muted"
                    />
                  ))}
                </div>
                <div>
                  <p className="font-medium">{recentOrder.items.length} item(s)</p>
                  <p className="text-sm text-muted-foreground capitalize">
                    {recentOrder.status}
                  </p>
                </div>
              </div>
              <Link href={`/account/orders/${recentOrder.id}`}>
                <Button variant="outline" size="sm">
                  View Order
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Account Links */}
      <div className="grid gap-4 sm:grid-cols-2">
        {accountLinks.map((link) => (
          <Link key={link.href} href={link.href}>
            <Card className="h-full transition-colors hover:bg-muted/50">
              <CardContent className="flex items-center gap-4 p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-muted">
                  <link.icon className="h-6 w-6" />
                </div>
                <div className="flex-1">
                  <h3 className="font-medium">{link.title}</h3>
                  <p className="text-sm text-muted-foreground">{link.description}</p>
                </div>
                <ChevronRight className="h-5 w-5 text-muted-foreground" />
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  )
}
