'use client'

import { use, useState, useMemo } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { ChevronRight } from 'lucide-react'
import { getCategoryBySlug, categories } from '@/lib/data/categories'
import { getProductsByCategory, products as allProducts } from '@/lib/data/products'
import { ProductFilters as FilterType } from '@/lib/types'
import { ProductGrid } from '@/components/products/product-grid'
import { ProductFilters } from '@/components/products/product-filters'
import { ProductSort } from '@/components/products/product-sort'

export default function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params)
  const category = getCategoryBySlug(slug)
  const [filters, setFilters] = useState<FilterType>({})

  // Get products based on category
  const categoryProducts = useMemo(() => {
    if (slug === 'sale') {
      return allProducts.filter((p) => p.compareAtPrice && p.compareAtPrice > p.price)
    }
    return getProductsByCategory(slug)
  }, [slug])

  const filteredProducts = useMemo(() => {
    let result = [...categoryProducts]

    // Filter by sizes
    if (filters.sizes && filters.sizes.length > 0) {
      result = result.filter((p) => p.sizes.some((s) => filters.sizes!.includes(s)))
    }

    // Filter by colors
    if (filters.colors && filters.colors.length > 0) {
      result = result.filter((p) => p.colors.some((c) => filters.colors!.includes(c.name)))
    }

    // Filter by price
    if (filters.minPrice) {
      result = result.filter((p) => p.price >= filters.minPrice!)
    }
    if (filters.maxPrice) {
      result = result.filter((p) => p.price <= filters.maxPrice!)
    }

    // Filter by in stock
    if (filters.inStock) {
      result = result.filter((p) => p.inStock)
    }

    // Sort
    switch (filters.sortBy) {
      case 'price-asc':
        result.sort((a, b) => a.price - b.price)
        break
      case 'price-desc':
        result.sort((a, b) => b.price - a.price)
        break
      case 'rating':
        result.sort((a, b) => b.rating - a.rating)
        break
      case 'popular':
        result.sort((a, b) => b.reviewCount - a.reviewCount)
        break
      case 'newest':
      default:
        result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
        break
    }

    return result
  }, [categoryProducts, filters])

  if (!category && slug !== 'sale') {
    notFound()
  }

  const displayCategory = category || {
    name: 'Sale',
    description: 'Discover amazing deals on premium fashion',
    image: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=1200&q=80',
    subcategories: [],
  }

  return (
    <div>
      {/* Hero Banner */}
      <div className="relative h-64 bg-muted md:h-80">
        <Image
          src={displayCategory.image}
          alt={displayCategory.name}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white">
          <h1 className="text-4xl font-bold tracking-tight md:text-5xl">{displayCategory.name}</h1>
          <p className="mt-2 max-w-xl text-lg text-white/90">{displayCategory.description}</p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Breadcrumbs */}
        <nav className="mb-6 flex items-center gap-2 text-sm text-muted-foreground">
          <Link href="/" className="hover:text-foreground">Home</Link>
          <ChevronRight className="h-4 w-4" />
          <span className="text-foreground">{displayCategory.name}</span>
        </nav>

        {/* Subcategories */}
        {displayCategory.subcategories && displayCategory.subcategories.length > 0 && (
          <div className="mb-8">
            <div className="flex flex-wrap gap-2">
              {displayCategory.subcategories.map((sub) => (
                <Link
                  key={sub.id}
                  href={`/category/${slug}/${sub.slug}`}
                  className="rounded-full border border-border px-4 py-2 text-sm font-medium transition-colors hover:bg-muted"
                >
                  {sub.name}
                </Link>
              ))}
            </div>
          </div>
        )}

        <div className="flex flex-col gap-8 lg:flex-row">
          {/* Filters Sidebar */}
          <ProductFilters
            filters={filters}
            onFilterChange={setFilters}
            productCount={filteredProducts.length}
          />

          {/* Products */}
          <div className="flex-1">
            {/* Sort & View Controls */}
            <div className="mb-6 flex items-center justify-between">
              <p className="text-sm text-muted-foreground lg:hidden">
                {filteredProducts.length} products
              </p>
              <div className="ml-auto">
                <ProductSort
                  sortBy={filters.sortBy}
                  onSortChange={(sortBy) => setFilters({ ...filters, sortBy })}
                />
              </div>
            </div>

            {/* Product Grid */}
            <ProductGrid products={filteredProducts} />
          </div>
        </div>

        {/* Other Categories */}
        <section className="mt-16 border-t border-border pt-16">
          <h2 className="mb-6 text-2xl font-bold">Shop Other Categories</h2>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {categories
              .filter((c) => c.slug !== slug)
              .slice(0, 4)
              .map((cat) => (
                <Link
                  key={cat.id}
                  href={`/category/${cat.slug}`}
                  className="group relative aspect-square overflow-hidden rounded-lg"
                >
                  <Image
                    src={cat.image}
                    alt={cat.name}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/30 transition-colors group-hover:bg-black/40" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-lg font-semibold text-white">{cat.name}</span>
                  </div>
                </Link>
              ))}
          </div>
        </section>
      </div>
    </div>
  )
}
