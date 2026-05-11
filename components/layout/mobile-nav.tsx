'use client'

import Link from 'next/link'
import { X, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet'
import { categories } from '@/lib/data/categories'
import { useAuth } from '@/lib/context/auth-context'

interface MobileNavProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function MobileNav({ open, onOpenChange }: MobileNavProps) {
  const { isAuthenticated, user, logout } = useAuth()

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="left" className="w-full max-w-sm p-0">
        <SheetHeader className="border-b border-border p-4">
          <div className="flex items-center justify-between">
            <SheetTitle className="text-lg font-bold">STYLEHUB</SheetTitle>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => onOpenChange(false)}
              aria-label="Close menu"
            >
              <X className="h-5 w-5" />
            </Button>
          </div>
        </SheetHeader>

        <ScrollArea className="h-[calc(100vh-65px)]">
          <div className="flex flex-col">
            {/* User Section */}
            <div className="border-b border-border p-4">
              {isAuthenticated ? (
                <div>
                  <p className="text-sm font-medium">
                    Hello, {user?.firstName}
                  </p>
                  <div className="mt-2 flex gap-2">
                    <Link
                      href="/account"
                      onClick={() => onOpenChange(false)}
                      className="text-sm text-muted-foreground hover:text-foreground"
                    >
                      My Account
                    </Link>
                    <span className="text-muted-foreground">|</span>
                    <button
                      onClick={() => {
                        logout()
                        onOpenChange(false)
                      }}
                      className="text-sm text-muted-foreground hover:text-foreground"
                    >
                      Sign Out
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex gap-2">
                  <Link
                    href="/login"
                    onClick={() => onOpenChange(false)}
                  >
                    <Button variant="outline" size="sm">
                      Sign In
                    </Button>
                  </Link>
                  <Link
                    href="/register"
                    onClick={() => onOpenChange(false)}
                  >
                    <Button size="sm">
                      Create Account
                    </Button>
                  </Link>
                </div>
              )}
            </div>

            {/* Categories */}
            <nav className="flex flex-col">
              {categories.map((category) => (
                <div key={category.id} className="border-b border-border">
                  <Link
                    href={`/category/${category.slug}`}
                    onClick={() => onOpenChange(false)}
                    className="flex items-center justify-between p-4 font-medium transition-colors hover:bg-muted"
                  >
                    <span className={category.slug === 'sale' ? 'text-red-600' : ''}>
                      {category.name}
                    </span>
                    <ChevronRight className="h-4 w-4 text-muted-foreground" />
                  </Link>
                </div>
              ))}
            </nav>

            {/* Quick Links */}
            <div className="p-4">
              <p className="mb-3 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Quick Links
              </p>
              <div className="flex flex-col gap-2">
                <Link
                  href="/products"
                  onClick={() => onOpenChange(false)}
                  className="text-sm text-muted-foreground hover:text-foreground"
                >
                  All Products
                </Link>
                <Link
                  href="/account/wishlist"
                  onClick={() => onOpenChange(false)}
                  className="text-sm text-muted-foreground hover:text-foreground"
                >
                  Wishlist
                </Link>
                <Link
                  href="/account/orders"
                  onClick={() => onOpenChange(false)}
                  className="text-sm text-muted-foreground hover:text-foreground"
                >
                  Track Order
                </Link>
                <Link
                  href="/contact"
                  onClick={() => onOpenChange(false)}
                  className="text-sm text-muted-foreground hover:text-foreground"
                >
                  Contact Us
                </Link>
                <Link
                  href="/faq"
                  onClick={() => onOpenChange(false)}
                  className="text-sm text-muted-foreground hover:text-foreground"
                >
                  FAQ
                </Link>
              </div>
            </div>
          </div>
        </ScrollArea>
      </SheetContent>
    </Sheet>
  )
}
