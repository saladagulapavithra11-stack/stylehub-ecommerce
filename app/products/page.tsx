'use client'

import { useState, useMemo } from 'react'
import { products } from '@/lib/data/products'
import { ProductFilters as FilterType } from '@/lib/types'
import { ProductGrid } from '@/components/products/product-grid'
import { ProductFilters } from '@/components/products/product-filters'
import { ProductSort } from '@/components/products/product-sort'

export default function ProductsPage() {
  const [filters, setFilters] = useState<FilterType>({})

  const filteredProducts = useMemo(() => {
    let result = [...products]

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
  }, [filters])

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">All Products</h1>
        <p className="mt-2 text-muted-foreground">
          Discover our curated collection of premium fashion
        </p>
      </div>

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
    </div>
  )
}
