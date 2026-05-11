"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ProductCard } from "@/components/products/product-card"
import { products } from "@/lib/data/products"
import { ArrowRight } from "lucide-react"

interface FeaturedProductsProps {
  title: string
  description?: string
  filter?: "featured" | "new" | "sale"
  limit?: number
  viewAllHref?: string
}

export function FeaturedProducts({
  title,
  description,
  filter = "featured",
  limit = 4,
  viewAllHref,
}: FeaturedProductsProps) {
  const filteredProducts = products
    .filter((product) => {
      if (filter === "featured") return product.isFeatured
      if (filter === "new") return product.isNew
      if (filter === "sale") return product.salePrice !== undefined
      return true
    })
    .slice(0, limit)

  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div>
            <h2 className="font-serif text-3xl font-bold tracking-tight sm:text-4xl">
              {title}
            </h2>
            {description && (
              <p className="mt-2 text-muted-foreground">{description}</p>
            )}
          </div>
          {viewAllHref && (
            <Button asChild variant="outline">
              <Link href={viewAllHref}>
                View All
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          )}
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  )
}
