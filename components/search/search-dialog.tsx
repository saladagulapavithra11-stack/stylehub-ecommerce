'use client'

import { useState, useEffect, useCallback } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Search, X, Clock, TrendingUp } from 'lucide-react'
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { ScrollArea } from '@/components/ui/scroll-area'
import { searchProducts } from '@/lib/data/products'
import { Product } from '@/lib/types'
import { VisuallyHidden } from '@radix-ui/react-visually-hidden'

interface SearchDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

const trendingSearches = ['Dresses', 'Cashmere', 'Leather Jacket', 'Sneakers']

export function SearchDialog({ open, onOpenChange }: SearchDialogProps) {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<Product[]>([])
  const [recentSearches, setRecentSearches] = useState<string[]>([])

  // Load recent searches from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('stylehub-recent-searches')
    if (saved) {
      try {
        setRecentSearches(JSON.parse(saved))
      } catch (e) {
        console.error('Failed to parse recent searches', e)
      }
    }
  }, [])

  // Save recent searches
  const saveSearch = useCallback((searchQuery: string) => {
    if (!searchQuery.trim()) return
    const updated = [searchQuery, ...recentSearches.filter((s) => s !== searchQuery)].slice(0, 5)
    setRecentSearches(updated)
    localStorage.setItem('stylehub-recent-searches', JSON.stringify(updated))
  }, [recentSearches])

  // Search as user types
  useEffect(() => {
    if (query.length >= 2) {
      const searchResults = searchProducts(query)
      setResults(searchResults.slice(0, 8))
    } else {
      setResults([])
    }
  }, [query])

  const handleClose = () => {
    onOpenChange(false)
    setQuery('')
    setResults([])
  }

  const handleSearch = (searchQuery: string) => {
    saveSearch(searchQuery)
    handleClose()
  }

  const clearRecentSearches = () => {
    setRecentSearches([])
    localStorage.removeItem('stylehub-recent-searches')
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="top-[5%] max-w-2xl translate-y-0 p-0 sm:top-[10%]">
        <VisuallyHidden>
          <DialogTitle>Search Products</DialogTitle>
        </VisuallyHidden>
        {/* Search Input */}
        <div className="flex items-center border-b border-border px-4">
          <Search className="h-5 w-5 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search for products..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && query.trim()) {
                handleSearch(query)
              }
            }}
            className="flex-1 border-0 px-4 py-6 text-base focus-visible:ring-0"
            autoFocus
          />
          {query && (
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setQuery('')}
              className="h-8 w-8"
            >
              <X className="h-4 w-4" />
            </Button>
          )}
        </div>

        <ScrollArea className="max-h-[60vh]">
          <div className="p-4">
            {/* Search Results */}
            {results.length > 0 ? (
              <div>
                <p className="mb-3 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Products ({results.length})
                </p>
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                  {results.map((product) => (
                    <Link
                      key={product.id}
                      href={`/products/${product.slug}`}
                      onClick={() => handleSearch(query)}
                      className="group"
                    >
                      <div className="relative aspect-[3/4] overflow-hidden rounded-lg bg-muted">
                        <Image
                          src={product.images[0]}
                          alt={product.name}
                          fill
                          className="object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>
                      <p className="mt-2 truncate text-sm font-medium">{product.name}</p>
                      <p className="text-sm text-muted-foreground">${product.price}</p>
                    </Link>
                  ))}
                </div>
                <div className="mt-4">
                  <Link
                    href={`/search?q=${encodeURIComponent(query)}`}
                    onClick={() => handleSearch(query)}
                    className="text-sm font-medium underline underline-offset-4 hover:no-underline"
                  >
                    View all results
                  </Link>
                </div>
              </div>
            ) : query.length >= 2 ? (
              <div className="py-8 text-center">
                <p className="text-muted-foreground">No products found for &quot;{query}&quot;</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Try a different search term
                </p>
              </div>
            ) : (
              <div className="space-y-6">
                {/* Recent Searches */}
                {recentSearches.length > 0 && (
                  <div>
                    <div className="mb-3 flex items-center justify-between">
                      <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                        Recent Searches
                      </p>
                      <button
                        onClick={clearRecentSearches}
                        className="text-xs text-muted-foreground hover:text-foreground"
                      >
                        Clear all
                      </button>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {recentSearches.map((search) => (
                        <button
                          key={search}
                          onClick={() => {
                            setQuery(search)
                          }}
                          className="flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-sm transition-colors hover:bg-muted"
                        >
                          <Clock className="h-3 w-3 text-muted-foreground" />
                          {search}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Trending Searches */}
                <div>
                  <p className="mb-3 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    Trending
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {trendingSearches.map((search) => (
                      <button
                        key={search}
                        onClick={() => {
                          setQuery(search)
                        }}
                        className="flex items-center gap-1.5 rounded-full bg-muted px-3 py-1.5 text-sm transition-colors hover:bg-muted/80"
                      >
                        <TrendingUp className="h-3 w-3 text-muted-foreground" />
                        {search}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  )
}
