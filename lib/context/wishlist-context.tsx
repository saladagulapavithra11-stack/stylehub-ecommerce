'use client'

import { createContext, useContext, useEffect, useState, useCallback } from 'react'
import { Product, WishlistItem } from '@/lib/types'

interface WishlistContextType {
  items: WishlistItem[]
  itemCount: number
  addItem: (product: Product) => void
  removeItem: (productId: string) => void
  isInWishlist: (productId: string) => boolean
  toggleWishlist: (product: Product) => void
  clearWishlist: () => void
}

const WishlistContext = createContext<WishlistContextType | undefined>(undefined)

export function WishlistProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<WishlistItem[]>([])
  const [isHydrated, setIsHydrated] = useState(false)

  // Load wishlist from localStorage on mount
  useEffect(() => {
    const savedWishlist = localStorage.getItem('stylehub-wishlist')
    if (savedWishlist) {
      try {
        setItems(JSON.parse(savedWishlist))
      } catch (e) {
        console.error('Failed to parse wishlist from localStorage', e)
      }
    }
    setIsHydrated(true)
  }, [])

  // Save wishlist to localStorage on change
  useEffect(() => {
    if (isHydrated) {
      localStorage.setItem('stylehub-wishlist', JSON.stringify(items))
    }
  }, [items, isHydrated])

  const addItem = useCallback((product: Product) => {
    setItems((prevItems) => {
      // Check if item already exists
      if (prevItems.some((item) => item.product.id === product.id)) {
        return prevItems
      }

      const newItem: WishlistItem = {
        id: `wishlist-${product.id}-${Date.now()}`,
        product,
        addedAt: new Date().toISOString(),
      }
      return [...prevItems, newItem]
    })
  }, [])

  const removeItem = useCallback((productId: string) => {
    setItems((prevItems) => prevItems.filter((item) => item.product.id !== productId))
  }, [])

  const isInWishlist = useCallback((productId: string) => {
    return items.some((item) => item.product.id === productId)
  }, [items])

  const toggleWishlist = useCallback((product: Product) => {
    if (isInWishlist(product.id)) {
      removeItem(product.id)
    } else {
      addItem(product)
    }
  }, [isInWishlist, removeItem, addItem])

  const clearWishlist = useCallback(() => {
    setItems([])
  }, [])

  return (
    <WishlistContext.Provider
      value={{
        items,
        itemCount: items.length,
        addItem,
        removeItem,
        isInWishlist,
        toggleWishlist,
        clearWishlist,
      }}
    >
      {children}
    </WishlistContext.Provider>
  )
}

export function useWishlist() {
  const context = useContext(WishlistContext)
  if (context === undefined) {
    throw new Error('useWishlist must be used within a WishlistProvider')
  }
  return context
}
